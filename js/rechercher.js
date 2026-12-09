
import { afficherData, containerPlants } from "./afficherPlants.js"

let linkedArray = []

let searchValue = ''
let categoryValue = ''
let sortValue = ''

const plantNotFound = () => {
    containerPlants.textContent = ''
    let p = document.createElement('p')
    p.className = 'text-red-600 text-2xl'
    p.textContent = 'Aucun resultat 😢'
    containerPlants.append(p)
}

const sort = ()=>{
    if (sortValue === 'A-Z') {
        linkedArray.sort((a, b) => a.name.localeCompare(b.name))
    } else if (sortValue === 'Z-A') {
        linkedArray.sort((a, b) => b.name.localeCompare(a.name))
    } else if (sortValue === 'PrixCroissant') {
        linkedArray.sort((a, b) => a.price - b.price)
    } else if (sortValue === 'PrixDecroissant') {
        linkedArray.sort((a, b) => b.price - a.price)
    } else if (sortValue === 'StockCroissant') {
        linkedArray.sort((a, b) => a.quantity - b.quantity)
    } else if (sortValue === 'StockDecroissant') {
        linkedArray.sort((a, b) => b.quantity - a.quantity)
    }

}

const filtrerPlants = (plants) => {
    linkedArray = plants.filter(plant => {
        let search = plant.name.toLowerCase().includes(searchValue) || plant.scientificName.toLowerCase().includes(searchValue)
        let category = categoryValue === '' || plant.category.toLowerCase() === categoryValue

        return search && category
    })

    sort()
    if (linkedArray.length > 0) {
        afficherData(linkedArray)
    } else {
        plantNotFound()
    }
}

const eventRecherch = (event, plants) => {
    if (event.target.classList.contains('RechercherPlantsName')) {
        searchValue = event.target.value.toLowerCase().trim()
    }

    if (event.target.classList.contains('selectCategories')) {
        categoryValue = event.target.value.toLowerCase()
    }

    if (event.target.classList.contains('trier')) {
        sortValue = event.target.value
    }

    filtrerPlants(plants)
}

export const eventRechrche = (plants) => {
    document.getElementById('containerRechrche').addEventListener('input', event => {eventRecherch(event, plants)})
}
