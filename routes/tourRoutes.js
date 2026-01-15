const express = require('express');

const tourController = require('../controllers/tourController');

const router = express.Router();

// router.param('id',tourController.checkID)

router
  .route('/top-5-cheap')
  .get(tourController.aliasTopCheap, tourController.getAllTours);

router.route('/tour-stats').get(tourController.getTourStats);

router
  .route('/')
  .get(tourController.getAllTours)
  .post(tourController.addNewTour);

router
  .route('/:id')
  .get(tourController.getTourById)
  .delete(tourController.deleteTour)
  .patch(tourController.updateTour);

module.exports = router;
