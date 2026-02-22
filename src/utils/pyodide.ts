import { loadPyodide as loadPyodideBase } from 'pyodide';

export const loadPyodide = async () => {
  // Load pyodide from the installed package and its associated CDN assets
  // We match the version from package.json: 0.29.3
  return await loadPyodideBase({
    indexURL: "https://cdn.jsdelivr.net/pyodide/v0.29.3/full/"
  });
};
