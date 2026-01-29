const { SERVICES } = require('../config');
const { forwardRequest } = require('../utils/requestHelper');


exports.tokenService = async (req, res) => {
  console.log('Gateway received:', req.method, req.originalUrl);
  //console.log(`Request handled by worker PID: ${process.pid}`);
try {
    const response = await forwardRequest(req, SERVICES.TOKEN);
    res.status(response.status).send(response.data);
  } catch (err) {
    res.status(502).send({ error: 'Token service unavailable' });
  }
};


exports.loyaltyService = async (req, res) => {
  try {
    const response = await forwardRequest(req, SERVICES.LOYALTY);
    res.status(response.status).send(response.data);
  } catch (err) {
    res.status(502).send({ error: 'Loyalty service unavailable' });
  }
};

exports.surveyService = async (req, res) => {
  try {
    const response = await forwardRequest(req, SERVICES.SURVEY);
    res.status(response.status).send(response.data);
  } catch (err) {
    res.status(502).send({ error: 'Survey service unavailable' });
  }
};
