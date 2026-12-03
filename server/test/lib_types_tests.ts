import { readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import ts from 'typescript';
import { expect } from './support/app.ts';

// lib/, scripts/ and data/ pair JavaScript modules with hand-written .d.ts /
// .d.mts declarations. TypeScript checks callers against those declarations,
// but compares a declaration's own exports with nothing unless we inspect both.
const ROOT = path.resolve(import.meta.dirname, '..', '..');
const LIB = path.join(ROOT, 'lib');
const SCRIPTS = path.join(ROOT, 'scripts');
const DATA = path.join(ROOT, 'data');
const require = createRequire(import.meta.url);

const declarations = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(dir, entry.name);
    // The core (lib/core) is TypeScript: its types are its source, which tsc -p lib/core checks.
    if (entry.isDirectory()) return file === path.join(LIB, 'core') ? [] : declarations(file);
    return entry.name.endsWith('.d.ts') || entry.name.endsWith('.d.mts') ? [file] : [];
  });

const extraDeclarations = [
  ...readdirSync(SCRIPTS)
    .filter((name) => name.endsWith('.d.mts') || name.endsWith('.d.ts'))
    .map((name) => path.join(SCRIPTS, name)),
  path.join(DATA, 'index.d.ts')
];

describe('lib types', () => {
  const files = declarations(LIB);
  const allDeclarations = [...files, ...extraDeclarations];
  const program = ts.createProgram(allDeclarations, { noEmit: true, types: ['node'] });
  const checker = program.getTypeChecker();

  /** The values a .d.ts exports, following export * to the modules it names. */
  const declared = (file: string): string[] => {
    const module = checker.getSymbolAtLocation(program.getSourceFile(file)!);
    if (!module) return [];
    return checker
      .getExportsOfModule(module)
      .filter((symbol) => {
        const target = symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
        return (target.flags & ts.SymbolFlags.Value) !== 0;
      })
      .map((symbol) => symbol.name)
      .sort();
  };

  it('finds the declarations', () => {
    expect(files.length).to.be.greaterThan(30);
  });

  it('has declarations that are correct TypeScript, the ones no module of lib reads included', () => {
    // lib/tsconfig.json checks only the .d.ts files its JavaScript reaches, and the server's and the
    // client's checks skip declaration files, so entry points such as recipe/index.d.ts were checked by
    // nothing. This checks every one, with the library's own settings.
    const checked = ts.createProgram(allDeclarations, {
      noEmit: true,
      target: ts.ScriptTarget.ES2024,
      lib: ['lib.es2024.d.ts'],
      module: ts.ModuleKind.NodeNext,
      moduleResolution: ts.ModuleResolutionKind.NodeNext,
      types: ['node'],
      skipLibCheck: false
    });
    const problems = ts.getPreEmitDiagnostics(checked).map((diagnostic) => {
      const where = diagnostic.file ? path.relative(ROOT, diagnostic.file.fileName) + ': ' : '';
      return where + ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n');
    });
    expect(problems).to.eql([]);
  });

  it('declares what the solver takes and what a choosing always gives as they are', () => {
    // The declarations drifted: boundedLeastSquares did not take `normal` (A^T A and A^T b worked out
    // once, as fit.js passes them), and a selection's cutShort, which select.js always sets, was optional.
    const index = program.getSourceFile(path.join(LIB, 'chemistry', 'index.d.ts'))!;
    const exports = checker.getExportsOfModule(checker.getSymbolAtLocation(index)!);
    const exported = (name: string) => exports.find((symbol) => symbol.name === name)!;
    const solver = checker.getTypeOfSymbol(exported('boundedLeastSquares'));
    const [signature] = checker.getSignaturesOfType(solver, ts.SignatureKind.Call);
    const problem = checker.getTypeOfSymbol(signature!.parameters[0]!);
    const normal = problem.getProperty('normal');
    expect(normal, 'boundedLeastSquares takes normal').to.not.equal(undefined);
    const shape = checker.getNonNullableType(checker.getTypeOfSymbol(normal!));
    expect(shape.getProperty('gram'), 'normal.gram').to.not.equal(undefined);
    expect(shape.getProperty('atb'), 'normal.atb').to.not.equal(undefined);
    const cutShort = checker.getDeclaredTypeOfSymbol(exported('Selection')).getProperty('cutShort')!;
    expect(cutShort.flags & ts.SymbolFlags.Optional, 'Selection.cutShort is always given').to.equal(0);
    // And the JavaScript does give it, a boolean, as declared.
    const chemistry = require(path.join(LIB, 'chemistry', 'index.js')) as {
      selectMaterials: (lines: object[], target: object) => { cutShort: unknown };
    };
    const silica = { name: 'Silica', percentmole: 'percent', loi: 0, fields: [{ name: 'SiO2', amount: 100 }] };
    const whiting = { name: 'Whiting', percentmole: 'percent', loi: 0, fields: [{ name: 'CaO', amount: 100 }] };
    const selection = chemistry.selectMaterials(
      [
        { material: silica, start: 0 },
        { material: whiting, start: 0 }
      ],
      { CaO: 1, SiO2: 3 }
    );
    expect(selection.cutShort).to.be.a('boolean');
  });

  for (const file of files) {
    const name = path
      .relative(LIB, file)
      .replace(/\\/g, '/')
      .replace(/\.d\.ts$/, '');
    it(`lib/${name}.js exports what lib/${name}.d.ts declares`, () => {
      const exported = Object.keys(require(file.replace(/\.d\.ts$/, '.js')) as object).sort();
      expect(exported).to.eql(declared(file));
    });
  }

  for (const file of extraDeclarations) {
    const rel = path.relative(ROOT, file).replace(/\\/g, '/');
    const impl = file.endsWith('.d.mts') ? file.replace(/\.d\.mts$/, '.mjs') : file.replace(/\.d\.ts$/, '.js');
    const implRel = path.relative(ROOT, impl).replace(/\\/g, '/');
    it(`${implRel} exports what ${rel} declares`, async () => {
      const exported = file.endsWith('.d.mts')
        ? Object.keys((await import(pathToFileURL(impl).href)) as object)
            .filter((k) => k !== 'default' || declared(file).includes('default'))
            .sort()
        : Object.keys(require(impl) as object).sort();
      expect(exported).to.eql(declared(file));
    });
  }
});
