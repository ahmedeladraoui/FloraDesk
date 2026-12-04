import { afficherData, containerPlants } from "./afficherPlants.js"
import { eventRechrche } from "./rechrcher.js"
import { supprimerPlant } from "./supprimerPlant.js"
import { ajouterPlants } from "./ajouterPlant.js"
import { moddiferPlants, remplirFormModify } from "./modification.js"
import { kpis } from "./kpis.js"


export const formPlant = document.forms.formPlant
let plants = []


const containerPlantsEvent = (plants) => {
    containerPlants.addEventListener('click', event => {
        if (event.target.classList.contains('supprimerPlant')) supprimerPlant(event, plants)
        if (event.target.classList.contains('modifyPlant')) remplirFormModify(plants)
    })
}
const getData = async () => {
    try {
        const res = await fetch('./data/plants.json')
        const data = await res.json()

        plants = data.plants
        // console.log('plants=> ',plants)
        if (localStorage.getItem('plants') !== null) {
            plants = JSON.parse(localStorage.getItem('plants'))
            console.log('plants=>>',plants)
        } else if(localStorage.getItem('plants') === null){
            localStorage.setItem('plants',JSON.stringify(plants))
        }

        kpis(plants)
        remplirSelectCategory(plants)
        afficherData(plants)
        eventRechrche(plants)
        containerPlantsEvent(plants)

        formPlant.addEventListener('submit', event => {
            if (formPlant.checkId.value == '') {
                console.log(formPlant.checkId.value)
                console.log('ajouter')
                ajouterPlants(event, plants)
            }
            if (formPlant.checkId.value !== '') {
                console.log('mdf')
                moddiferPlants(event, plants)
            }
        })
    } catch (err) {
        document.getElementById('spiner').classList.add('hidden')
        let p = document.createElement('p')
        p.textContent = "Il y a une erreur!"
        containerPlants.append(p)
    }
}

const remplirSelectCategory = (plants) => {
    let containerCategories = document.querySelectorAll('.selectCategories')
    console.log(containerCategories)
    const categories = new Set(plants.map(plant => plant.category))

    containerCategories.forEach(element => {
        categories.forEach(category => {
            let option = document.createElement('option')
            option.setAttribute('value', category)
            option.textContent = category
            element.append(option)
        })
    })
}

document.getElementById('annuler').addEventListener('click',()=>{
    formPlant.reset()
})


getData()