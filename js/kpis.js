export const kpis = (plants)=>{
    let countPlants = plants.filter(plant=>plant.quantity > 0).reduce((acc)=>acc+1,0)
    document.getElementById('nombrePlants').textContent = countPlants

    let totaleStock = plants.filter(plant=>plant.quantity > 0).reduce((acc,value)=>acc + value.quantity,0)
    console.log('stocktotal=> ',totaleStock)
    document.getElementById('stockTotal').textContent = totaleStock

    let valeurStock = plants.filter(plant => plant.quantity > 0).reduce((total, plant) => total + (plant.price * plant.quantity), 0)

    console.log(valeurStock)
    document.getElementById('valeaurStock').textContent = `${valeurStock} DH`
}
