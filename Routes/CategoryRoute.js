const express = require("express");
const {getcategories,createcategories,getcategory,updatecategory,deletecategory} = require("../Services/CategoryService");

const router = express.Router();

router.route(`/`).get(getcategories).post(createcategories);
router.route(`/:id`).get(getcategory).patch(updatecategory).delete(deletecategory);
module.exports = router;