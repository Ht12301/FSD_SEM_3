export default function calculateArea(length, width) {
  return length * width;
}

export function calculate_area_circle(radius) {
    return 3.14 * radius * radius;
    }
console.log(calculateArea(5, 4)); 
console.log(calculate_area_circle(3));