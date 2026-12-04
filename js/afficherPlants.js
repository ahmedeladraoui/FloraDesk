import { kpis } from "./kpis.js"
export const containerPlants = document.getElementById('containerPlant')
export const  afficherData = (data) => {
  containerPlants.textContent = ''
  document.getElementById('spiner').classList.add('hidden')
  console.log('the data affichage=> ',data.length)
  if (data.length > 0) {
    data.forEach(plant => {
      containerPlants.append(div(plant))
    })
    return
  }else{
    console.log('there is no data!!!')
    
  }
}


const div = (data) => {
  let article = document.createElement('article')
  article.className = 'bg-white border border-stone-200 rounded-xl p-5'
  article.setAttribute('id', data.id)
  containerPlants.append(article)

  let divImg = document.createElement('div')
  divImg.className = 'h-60 rounded-lg overflow-hidden'
  article.append(divImg)

  let img = document.createElement('img')
  img.className = 'w-full h-full object-cover'
  img.setAttribute("src", data.image)
  img.setAttribute('alt', data.name)
  divImg.append(img)

  let h3 = document.createElement('h3')
  h3.className = 'font-bold text-lg mt-4'
  h3.textContent = `Nom: ${data.name}`
  article.append(h3)

  let pName = document.createElement('p')
  pName.className = 'text-sm text-stone-500 italic'
  pName.textContent = `Scientific Nom: ${data.scientificName}`
  article.append(pName)

  let divBody = document.createElement('div')
  divBody.className = 'mt-4 space-y-2 text-sm'
  article.append(divBody)

  let pCategory = document.createElement('p')
  pCategory.textContent = `categorie: ${data.category}`
  divBody.append(pCategory)

  let pExposition = document.createElement('p')
  pExposition.textContent = `Position: ${data.exposition}`
  divBody.append(pExposition)

  let pArrosage = document.createElement('p')
  pArrosage.textContent = `Arrosage: ${data.watering}`
  divBody.append(pArrosage)

  let pPrix = document.createElement('p')
  pPrix.textContent = `Prix: ${data.price}`
  divBody.append(pPrix)

  let pStock = document.createElement('p')
  pStock.className = `${data.quantity >= 5 ? 'bg-green-300 text-green-800' : 'bg-red-300 text-red-800'} w-fit p-1 rounded-xl `
  pStock.textContent = `Quantite: ${data.quantity}`
  divBody.append(pStock)

  let divActions = document.createElement('div')
  divActions.className = 'flex gap-3 mt-4'
  article.append(divActions)

  let buttonSupprimer = document.createElement('button')
  buttonSupprimer.className = 'supprimerPlant bg-red-800 px-3 py-2 text-red-100 rounded-lg'
  buttonSupprimer.textContent = 'Supprimer'
  buttonSupprimer.setAttribute('type', 'button')
  let iconSupprimer = document.createElement('i')
  iconSupprimer.className = 'supprimerPlant fa-solid fa-trash ml-1'
  buttonSupprimer.append(iconSupprimer)
  divActions.append(buttonSupprimer)

  let buttonModifier = document.createElement('label')
  buttonModifier.className = 'modifyPlant bg-green-800 px-3 py-2 text-green-100 rounded-lg cursor-pointer'
  buttonModifier.textContent = 'Modifier'
  buttonModifier.setAttribute('for','modal-toggle')
  let iconModifier = document.createElement('i')
  iconModifier.className = 'modifyPlant fa-regular fa-pen-to-square ml-1'
  buttonModifier.append(iconModifier)
  divActions.append(buttonModifier)

  return article
}