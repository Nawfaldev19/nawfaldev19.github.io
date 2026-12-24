/** 5760 -> "5,760". Not toLocaleString: its first call loads the browser's language data and can stall the page. */
export const commas = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, ',')
