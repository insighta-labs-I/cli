'use strict';

function handleError(err) {
if (err.response?.data) {
console.log('❌', err.response.data.message || err.response.data);
} else {
console.log('❌', err.message);
}
}

module.exports = { handleError };
