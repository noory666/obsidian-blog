document
.querySelectorAll('.pagination-default li a span')
.forEach(span => {
  console.log(span.innerHTML)
  if (span.innerHTML === '««') {
    span.innerHTML = '<i class="fa-solid fa-angles-left"></i>'
  }
  if (span.innerHTML === '«') {
    span.innerHTML = '<i class="fa-solid fa-angle-left"></i>'
  }
  if (span.innerHTML === '»') {
    span.innerHTML = '<i class="fa-solid fa-angle-right"></i>'
  }
  if (span.innerHTML === '»»') {
    span.innerHTML = '<i class="fa-solid fa-angles-right"></i>'
  }
})