const ul = document.querySelector('ul')

const cars = ['mazda', 'mers', 'audi', 'bmv', 'byd']

cars.forEach(element => {
    const li = document.createElement('li')
    li.textContent = element
    ul.append(li)
})

const h2 = document.createElement('h2')

h2.innerHTML = cars.join('<br>')
document.body.append(h2)

cars.push('volvo')
addCars()

cars.unshift('kia')
addCars()

const deleteCar = cars.pop()
addCars()

console.log(deleteCar)

const deleteCar2 = cars.shift()
addCars()
console.log(deleteCar2)

const deleteCar3 = cars.splice(2 , 1)
addCars()
console.log(deleteCar3)

const deleteCar4 = cars.splice(1 , 2)
addCars()
console.log(deleteCar4)