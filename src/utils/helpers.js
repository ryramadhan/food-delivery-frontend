export const groupBy = (arr, key) => arr.reduce((acc, item) => ((acc[item[key]] ||= []).push(item), acc), {});
