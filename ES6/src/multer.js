export const uploadFile = () => {
  const storage = multer.diskStorage({
    destination: (req, file, callback) => {
      const dest = `uploads/${req.user.id}_${req.user.name}`
      req.dest = dest
      const fullDest = path.resolve('.', dest)
      console.log(dest);

      if (!fs.existsSync(fullDest)) {
        fs.mkdirSync(fullDest, { recursive: true })
      }
      callback(null, fullDest)
    },
    filename: (req, file, callback) => {
      const name = req.user.name + "__" + file.originalname
      callback(null, name)
    }
  })
  
  return multer({ storage })
}
