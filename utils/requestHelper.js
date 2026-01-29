const axios = require('axios');

exports.forwardRequest = async (req, serviceUrl) => {
  /*return axios({
    method: req.method,
    url: `${serviceUrl}${req.originalUrl}`,
    data: req.body,
    headers: req.headers,
    timeout: 5000
  });*/

  // Mock response for testing without actual services
  return {
    status: 200,
    data: { message: `Request forwarded to ${serviceUrl}${req.originalUrl}` }
  };
};
