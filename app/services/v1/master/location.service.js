const https = require('https');
const { Config } = require('../../../../config/config');

// get the location address and details
exports.getReverseGeoLocation = ({ lat, long }) => {
    return new Promise(async function (resolve, reject) {
        const GOOGLE_MAP_API = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${long}&key=${Config.google.map_api_key}`;

        https.get(GOOGLE_MAP_API, (response) => {
            var body = '';
            response.on('data', function (chunk) {
                body += chunk;
            });
            response.on('end', function () {
                
                let address = JSON.parse(body);
                let formattedAddress = '';
                let additionalInformation = '';
                let compoundAddress = '';
                let latLong = '';
                let state = '';
                let city = '';
                let pincode = '';
                if (address.results.length) {
                    formattedAddress = address.results[0].formatted_address
                    additionalInformation = address.results[0]
                    compoundAddress = address.results[1].formatted_address
                    latLong = address.results[0].geometry.location
                    
                    address.results[0].address_components.map(addressItem => {
                        if (addressItem.types.includes('administrative_area_level_1')) {
                            state = addressItem.long_name
                        } else if (addressItem.types.includes('administrative_area_level_2')) {
                            city = addressItem.long_name
                        } else if (addressItem.types.includes('postal_code')) {
                            pincode = addressItem.long_name
                        }
                    })

                }
                let humanReadableAddress = {
                    "formattedAddress": formattedAddress,
                    "compoundAddress": compoundAddress,
                    "latLong": latLong,
                    "state": state,
                    "city": city,
                    "pincode": pincode,
                    "additionalInformation": additionalInformation
                };

                resolve(humanReadableAddress)
            });
        }).on('error', (error) => {
            reject(error)
        });
    });
};

// get the lat & long of a location
exports.getGeoLocation = ({ address }) => {
    return new Promise(async function (resolve, reject) {
        const GOOGLE_MAP_API = `https://maps.googleapis.com/maps/api/geocode/json?address=${address}&key=${Config.google.map_api_key}`;

        https.get(GOOGLE_MAP_API, (response) => {
            var body = '';
            response.on('data', function (chunk) {
                body += chunk;
            });
            response.on('end', function () {
                let address = JSON.parse(body);
                let formattedAddress = '';
                let additionalInformation = '';
                let compoundAddress = '';
                let latLong = '';
                let state = '';
                let city = '';
                let pincode = '';
                if (address.results.length) {
                    formattedAddress = address.results[0].formatted_address
                    additionalInformation = address.results[0]
                    //compoundAddress = address.results[1].formatted_address
                    latLong = address.results[0].geometry.location
                    
                    address.results[0].address_components.map(addressItem => {
                        if (addressItem.types.includes('administrative_area_level_1')) {
                            state = addressItem.long_name
                        } else if (addressItem.types.includes('administrative_area_level_2')) {
                            city = addressItem.long_name
                        } else if (addressItem.types.includes('postal_code')) {
                            pincode = addressItem.long_name
                        }
                    })

                }
                let humanReadableAddress = {
                    "formattedAddress": formattedAddress,
                    "compoundAddress": compoundAddress,
                    "latLong": latLong,
                    "state": state,
                    "city": city,
                    "pincode": pincode,
                    "additionalInformation": additionalInformation
                };

                resolve(humanReadableAddress)
            });
        }).on('error', (error) => {
            reject(error)
        });
    });
};

exports.getCalculatedDistance = ({ origins, destinations }) => {
    return new Promise(async function (resolve, reject) {
        const GOOGLE_DISTANCE_API = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${origins}&destinations=${destinations}&travelMode=DRIVING&key=${Config.google.map_api_key}`;

        https.get(GOOGLE_DISTANCE_API, (response) => {
            var body = '';
            response.on('data', function (chunk) {
                body += chunk;
            });
            response.on('end', function () {
                let distance = JSON.parse(body);

                let humanReadableDistance = { distance: '', duration: '' };
                if (distance.rows.length) {
                    humanReadableDistance['distance'] = distance.rows[0].elements[0].distance.text
                    humanReadableDistance['duration'] = distance.rows[0].elements[0].duration.text
                }

                resolve(humanReadableDistance)
            });
        }).on('error', (error) => {
            reject(error)
        });
    });
};