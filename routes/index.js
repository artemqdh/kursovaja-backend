const express = require('express');
const router = express.Router();

router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

router.post('/submit-form', (req, res) => {
    console.log('📧 Form data:', req.body);
    
    res.json({
        success: true,
        message: 'Got your form!',
        yourData: req.body
    });
});

module.exports = router;