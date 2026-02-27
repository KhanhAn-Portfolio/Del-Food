/**
 * Format a number as Vietnamese Dong.
 * e.g. 123000 → "123.000 ₫"
 */
export const formatVND = (price) => {
    return Number(price).toLocaleString('vi-VN') + ' ₫'
}
