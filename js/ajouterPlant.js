import { formPlant } from "./main.js"
import { afficherData } from "./afficherPlants.js"
import { kpis } from "./kpis.js"

export const ajouterPlants = (event, plants) => {
    event.preventDefault()
    let nomPlant = formPlant.nom.value
    let scientificName = formPlant.ScientificName.value
    let categoryPlant = formPlant.categoryPlant.value
    let exposition = formPlant.exposition.value
    let watering = formPlant.watering.value
    let quantity = formPlant.quantity.value
    let prix = formPlant.Pix.value
    let spansValidation = formPlant.querySelectorAll('.erreurValidation')
    if (formIsValid(nomPlant, scientificName, exposition, watering, prix, quantity) == true) {
        spansValidation.forEach(element => { element.textContent = '' })
        let newPlant = {
            id: Date.now(),
            name: nomPlant,
            scientificName: scientificName,
            category: categoryPlant,
            exposition: exposition,
            watering: watering,
            quantity: quantity,
            price: prix,
            image: "https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=600&q=80"
        }
        plants.push(newPlant)
        localStorage.setItem('plants',JSON.stringify(plants))
        afficherData(plants)
        kpis(plants)
        formPlant.reset()
    }
}


export const formIsValid = (nomPlantValid, scientificNameValid, expositionValid, wateringValid, prixValid, quantityValid) => {
    let isNamePlant = /^[a-zA-Z]/.test(nomPlantValid)
    let isScientificName = /^[a-zA-Z]/.test(scientificNameValid)
    let isExposition = /^[a-zA-Z]/.test(expositionValid)
    let isWatering = /^[a-zA-Z]/.test(wateringValid)
    let isPrix = /^[0-9]+(\.[0-9]+)?$/.test(prixValid) && Number(prixValid) > 0
    let isQuantity = /^\d+$/.test(quantityValid)
    let isValid = true

    if (!isNamePlant) {
        formPlant.nom.nextElementSibling.textContent = 'Nom non valid'
        isValid = false
    }
    if (isNamePlant) {
        formPlant.nom.nextElementSibling.textContent = ''
    }

    if (!isScientificName) {
        formPlant.ScientificName.nextElementSibling.textContent = 'scientificName non valid'
        isValid = false
    }
    if (isScientificName) {
        formPlant.ScientificName.nextElementSibling.textContent = ''
    }

    if (!isExposition) {
        formPlant.exposition.nextElementSibling.textContent = 'exposition non valid'
        isValid = false
    }
    if (isExposition) {
        formPlant.exposition.nextElementSibling.textContent = ''
    }

    if (!isWatering) {
        formPlant.watering.nextElementSibling.textContent = 'watering non valid'
        isValid = false
    }
    if (isWatering) {
        formPlant.watering.nextElementSibling.textContent = ''
    }

    if (!isPrix) {
        formPlant.Prix.nextElementSibling.textContent = 'Prix non valid'
        isValid = false
    }
    if (isPrix) {
        formPlant.Prix.nextElementSibling.textContent = ''
    }

    if (!isQuantity) {
        formPlant.quantity.nextElementSibling.textContent = 'Quntite non valid'
        isValid = false
    }
    if (isQuantity) {
        formPlant.quantity.nextElementSibling.textContent = ''
    }
    if (isValid) return true
}