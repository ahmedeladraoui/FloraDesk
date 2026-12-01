import { afficherData } from "./afficherPlants.js"
import { eventRechrche } from "./rechrcher.js"
const getData = async () =>{
    const res = await fetch('./data/plants.json')
    const data = await res.json()
        
    console.log(data.plants)
    remplirSelectCategory(data.plants)
    afficherData(data.plants)
    eventRechrche(data.plants)
}

const remplirSelectCategory = (plants)=>{
    let containerCategories = document.getElementById('Categories')
    const categories = new Set()
    plants.forEach(plant => {
        categories.add(plant.category)
    })
    categories.forEach(category=>{
        let option = document.createElement('option')
        option.setAttribute('value',category)
        option.textContent = category
        containerCategories.append(option)
    })
}

getData()