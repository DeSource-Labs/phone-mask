/**
 * @typedef {{ devDependencies?: Record<string, unknown>, scripts?: Record<string, unknown> }} PackageJson
 */
export const hooks = {
  beforePacking(/** @type {PackageJson} */ pkg) {
    delete pkg.devDependencies;
    delete pkg.scripts;
    return pkg;
  }
};
