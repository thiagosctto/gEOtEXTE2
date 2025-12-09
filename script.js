let h2 = document.querySelector('h2');


function success(position) {

    const latitude  = position.coords.latitude;
    const longitude = position.coords.longitude;

    console.log(latitude, longitude);

    h2.textContent = `Latitude: ${latitude} °, Longitude: ${longitude} °`;
}


function error(error) {
    console.log(error)
}

var watchID = navigator.geolocation.watchPosition(success, error, {
    enableHighAccuracy: true
});

//PARA PARAR DE MONITORAR A LOCALIZAÇÃO
//navigator.geolocation.clearWatch(watchID);