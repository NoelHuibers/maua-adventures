// Checked element access. The repo compiles with noUncheckedIndexedAccess, and in these
// raster loops an out-of-range index is always a bug, so fail loudly instead of reading undefined.

/** Returns `list[i]`, throwing a RangeError when there is no element at `i`. */
export function item<T>(list: ArrayLike<T>, i: number): T {
  const value = list[i];
  if (value === undefined) {
    throw new RangeError(`index ${i} out of range (length ${list.length})`);
  }
  return value;
}
