import { formPlant } from "./main.js";
import { formIsValid } from "./ajouterPlant.js";
import { afficherData } from "./afficherPlants.js";
import { kpis } from "./kpis.js";

let plantTarget;
export const remplirFormModify = (plants) => {
    plantTarget = event.target.closest('[id]').id
    let plantFound = plants.find(plant => plant.id == plantTarget)
    formPlant.checkId.value = plantFound.id

    formPlant.nom.value = plantFound.name
    formPlant.ScientificName.value = plantFound.scientificName
    formPlant.categoryPlant.value = plantFound.category
    formPlant.exposition.value = plantFound.category
    formPlant.watering.value = plantFound.watering
    formPlant.quantity.value = plantFound.quantity
    formPlant.Pix.value = plantFound.price
}


export const moddiferPlants = (event, plants) => {
    event.preventDefault()
    let plantFound = plants.find(plant => plant.id == plantTarget)
    console.log(plantTarget)
    console.log(plantFound)

    let nomPlant = formPlant.nom.value
    console.log()
    let scientificName = formPlant.ScientificName.value
    let categoryPlant = formPlant.categoryPlant.value
    let exposition = formPlant.exposition.value
    let watering = formPlant.watering.value
    let quantity = formPlant.quantity.value
    let prix = formPlant.Pix.value
    let spansValidation = formPlant.querySelectorAll('.erreurValidation')


    if (formIsValid(nomPlant, scientificName, exposition, watering, prix, quantity) == true) {
        spansValidation.forEach(element => { element.textContent = '' })
        plantFound.name = nomPlant
        plantFound.scientificName = scientificName
        plantFound.category = categoryPlant
        plantFound.exposition = exposition
        plantFound.watering = watering
        plantFound.quantity = Number(quantity)
        plantFound.price = Number(prix)
        console.log("plants after modify: ", plants)
        localStorage.setItem('plants', JSON.stringify(plants))
        swal({
            title: "Modifier avec succes",
            icon: "success"
        })
        afficherData(plants)
        kpis(plants)
        formPlant.reset()
        formPlant.checkId.value = ''
    }
}
