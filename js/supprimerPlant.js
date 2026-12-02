import { afficherData } from "./afficherPlants.js"
export const supprimerPlant = async (event, data) => {
    let confirmation = await swal({
        title: "Etes-vous sur ?",
        text: "Voulez-vous vraiment supprimer cette plant ?",
        icon: "warning",
        buttons: ["Annuler", "Confirmer"]
    })
    if (confirmation) {
        let plantTarget = event.target.closest('[id]').id
        let plantFound = data.findIndex(plant => plant.id == plantTarget)
        if (plantFound !== -1) {
            data.splice(plantFound, 1)
            afficherData(data)
        }
    }
}