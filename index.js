const express = require('express') //Framework
const mysql = require('mysql2') //Acceso BD
const bodyParser = require('body-parser') //Interactuar con JSON

const app = express()
app.use(bodyParser.json())

//Configuración de acceso
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'dbstoreperu'
})

//Apertura de la conexión
db.connect((err) => {
  if (err) throw err;
  console.log("Conectado a la BD de storeperu")
})

//Puerto del servidor
const PORT = 3000

//*** SERVICIOS WEB ***//
//GET      : LEER
//POST     : CREAR
//PUT      : ACTUALIZAR
//DELETE   : ELIMINAR

//CREAR PRODUCTO
app.post('/productos', (req, res) => { 

  //Deserialización de datos
  const { idmarca,descripcion,precio,stock,garantia} = req.body

  const sql = "INSERT INTO productos (idmarca,descripcion,precio,stock,garantia) VALUES (?,?,?,?,?)";
  db.query(sql, [idmarca,descripcion,precio,stock,garantia], (err, results) => {

    if (err) {
      return res.status(500).send({
        success: false,
        message: 'No se concretó el registro'
      })
    }

    res.send({
      success: true,
      message: 'Nuevo producto registrado',
      id: results.insertId
    })

  })
})


//LISTAR PRODUCTOS
app.get('/productos', (req, res) => { 

  const sql = "SELECT * FROM productos LIMIT 10"

  db.query(sql, (err, results) => { 

    if (err){
      return res.status(500).send({
        message: 'Error acceso a datos'
      })
    }

    res.json(results)

  })
})


//ACTUALIZAR
//Se enviará el ID por la URL(ENDPOINT)
//Se enviarán los datos por JSON 
app.put('/productos/:id', (req, res) => { 
  const {id}= req.params
  const{idmarca,descripcion,precio,stock,garantia} = req.body
const sql = "UPDATE productos SET idmarca=?, descripcion=?, precio=?, stock=?, garantia=? WHERE id=?";
  db.query(sql,[idmarca,descripcion,precio,stock,garantia ,id], (err,results)=> {
    if(err){
      res.status(500).send({
        success: false,
        message:'No se concretó la actualización'
      })
    }

    res.send({
      success: true,
      message:'Registro actualizado'
    })
  })
})


//ELIMINAR
//en un WS para eliminar se pasa la PK como parte de la ruta
//Ejemplo: DELETE- niwedservice.com/clientes/1

app.delete('/productos/:id', (req, res) => { 

  //¿De donde obtenemos el ID a borrar? => ENDPOINT (url)
  const {id} = req.params

  const sql = "DELETE FROM productos WHERE id = ?"

  db.query(sql,[id], (err,results ) => {

    //Cláusula de guarda
    if (err){
      return res.status(500).send({
        success:false,
        message: 'No se puede eliminar el registro' 
      })
    }

    if (results.affectedRows == 0 ){
      return res.status(404).send({
        success:false,
        message: 'No existe el producto'
      })
    }

    res.send({
      success:true,
      message: 'Eliminado correctamente'
    })

  })

})


//Iniciar servidor
app.listen(PORT, '192.168.56.1', () => { 
  console.log("Servidor iniciado en http://192.168.56.1:3000")
})