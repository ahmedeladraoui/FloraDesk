const containerMeteo = document.getElementById('containerMeteo')

let nomVille = ''
let conseils = []


const notFound = () => {
    document.getElementById('errorMeteo').classList.remove('hidden')
    containerMeteo.classList.add('hidden')
}
const getVille = async (nomVille) => {
    try {
        document.getElementById('spinerMeteo').classList.remove('hidden')
        document.getElementById('informationMetemo').classList.add('hidden')
        const res = await axios(`https://geocoding-api.open-meteo.com/v1/search?name=${nomVille}&count=1&language=en&format=json`)
        const data = await res.data.results
        
        if (data && data.length > 0) {
            localStorage.setItem('villeMeteo', JSON.stringify(nomVille))
        } else {
            notFound()
            return
        }
        
        const { latitude, longitude, name } = data[0]
        return { latitude, longitude, name }
    } catch (error) {
        notFound()
    }
}

const getMeteo = async (nomVille) => {
    try {
        const positionVille = await getVille(nomVille)
        const latitude = positionVille.latitude
        const longtitude = positionVille.longitude
        
        
        const res = await axios(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longtitude}&current=temperature_2m,rain,wind_speed_10m,precipitation_probability`)
        const data = await res.data
        
        
        if (data) {
            document.getElementById('errorMeteo').classList.add('hidden')
            
            document.getElementById('informationMetemo').classList.remove('hidden')
            containerMeteo.classList.remove('hidden')
            document.getElementById('spinerMeteo').classList.add('hidden')
            conseils = []
            conseilContainer.textContent = ''
            console.log("after empty=> ", conseils)
            console.log("probabillty=> ", data.current.precipitation_probability)
            if (data.current.precipitation_probability > 30) {
                conseils.push("il pourrait s'agir de pluie")
            }
            console.log("temperature=> ", data.current.temperature_2m)
            if (data.current.temperature_2m > 25) {
                console.log('conseil')
                conseils.push("Il fait chaud prends un parapluie et de l'eau avec toi")
            }
            console.log('after push=> ', conseils)
            
            document.getElementById('villeMeteo').textContent = positionVille.name
            document.getElementById('temperature').textContent = `${data.current.temperature_2m} ${data.current_units.temperature_2m}`
            document.getElementById('vent').textContent = `${data.current.wind_speed_10m} ${data.current_units.wind_speed_10m}`
            document.getElementById('rain').textContent = `${data.current.rain} ${data.current_units.rain}`
            
            if (conseils.length > 0) {
                conseils.forEach(conseil => {
                    let p = document.createElement('p')
                    p.className = 'text-stone-500 text-sm mt-2'
                    p.textContent = conseil
                    document.getElementById('conseilContainer').append(p)
                })
            }
            if (conseils.length == 0) {
                conseilContainer.textContent = ''
            }
        }
    } catch (erreur) {
        notFound()
    }
}
if (localStorage.getItem('villeMeteo') !== null) {
    nomVille = JSON.parse(localStorage.getItem('villeMeteo'))
    getMeteo(nomVille)
}

document.getElementById('buttonRechercherVille').addEventListener('click', async (event) => {
    nomVille = event.currentTarget.previousElementSibling.value.trim()
    console.log("nomVille=> ", nomVille)
    await getMeteo(nomVille)
})