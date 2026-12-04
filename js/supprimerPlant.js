import { afficherData } from "./afficherPlants.js"
import { kpis } from "./kpis.js"
export const supprimerPlant = async (event, plants) => {
    let confirmation = await swal({
        title: "Etes-vous sur ?",
        text: "Voulez-vous vraiment supprimer cette plant ?",
        icon: "warning",
        buttons: ["Annuler", "Confirmer"]
    })
    if (confirmation) {
        swal({
            title: "Supprimer avec succes",
            icon: "success"
        })
        let plantTarget = event.target.closest('[id]').id
        let plantFound = plants.findIndex(plant => plant.id == plantTarget)
        console.log("id=>",plantTarget)
        console.log("index=> ",plantFound)
        if (plantFound !== -1) {
            plants.splice(plantFound, 1)
            localStorage.setItem('plants',JSON.stringify(plants))
            afficherData(plants)
            kpis(plants)
        }
    }
}