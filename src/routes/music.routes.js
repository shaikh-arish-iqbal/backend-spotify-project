const express = require("express")
const musicController = require('../controllers/music.controller')
const multer = require('multer');
const authMiddleware = require("../middlewares/auth.middleware")

const upload = multer({
    storage: multer.memoryStorage()
})

const router = express.Router();

router.post("/upload", authMiddleware.authArtist,upload.single("music"), musicController.createMusic)

router.post("/album", authMiddleware.authArtist, musicController.createAlbum)
// removed empty route that caused "argument handler is required" error


router.get("/",authMiddleware.authUser, musicController.getAllMusics)

router.get("/albums", authMiddleware.authUser, musicController.getAllAlbums)

module.exports = router