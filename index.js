import express from 'express'
import fs from 'fs'
import { json } from 'stream/consumers'
import bodyParse from 'body-parser' //para el middleware

const app=express() //crear una app o servidor
                    //que acepta solicitudes http de un cliente
app.use(bodyParse.json())//toma el json enviado en el cuerpo
                         //de la solicitud y lo convierte a objeto javascript
                         //y asi esté disponible en req.body

//leer los datos del archivo db.json
const readData=()=>{
    try{
       const data=fs.readFileSync('./db.json')
       //retornar un objeto js 
       return JSON.parse(data)
    }catch(er){
        console.log(er)
    }
    
}

//escribir los datos en el archivo db.json
const writeData=(data)=>{
     try{
       fs.writeFileSync('./db.json',JSON.stringify(data))
    }catch(er){
        console.log(er)
    }
}

//ruta o endpoint de la solicitud raiz /
app.get('/',(req,res)=>{
    res.status(200).send('Welcome to my first API with node js!')
})

//ruta de la solicitud /books
app.get('/books',(req,res)=>{
    const data=readData()
    //enviar respuesta al cliente en format json
    res.json(data.books)
})

//ruta de la solicitud /books/:id
app.get('/books/:id',(req,res)=>{
    const data=readData()
    const id=parseInt(req.params.id)//convertir id a un entero
    const book=data.books.find((book)=>book.id===id)
    //responder al cliente con los datos del libro solicitado
    res.json(book)
})

//ruta para la solicitud de agregar nuevo registro con POST
app.post('/books',(req,res)=>{
    const data=readData()
    const body=req.body//cuerpo de la solicitud como objeto javascript
    const newBook={
        id:data.books.length+1,//incrementar en 1 para formar el nuevo id
        ...body//agregar los elementos o datos del cuerpo de la solicitud
    }
    data.books.push(newBook)//agregar el nuevo libro arreglo books
    writeData(data)//escribir en el archivo db. json
    res.json(newBook)//responde en formato json al cliente, enviadole el nuevo libro creado
})

//ruta para la solicitud de actualizar un registro usando el id del libro
app.put('/books/:id',(req,res)=>{
    const data=readData()
    const body=req.body
    const id=parseInt(req.params.id)
    const bookIndex=data.books.findIndex((book)=>book.id===id)
    data.books[bookIndex]={
        ...data.books[bookIndex],
        ...body
    }
    writeData(data)
    res.json({mensaje:"Libro actualizado satisfactoriamente"})
})

//ruta para la solicitud de eliminar un registro
app.delete('/books/:id',(req,res)=>{
    const data=readData()
    const id=parseInt(req.params.id)
    const bookIndex=data.books.findIndex((book)=>book.id===id)
    data.books.splice(bookIndex,1)
    writeData(data)
    res.json({mensaje:"Libro eliminado satisfactoriamente"})
})

//la app esta esperando solicitudes para atenderlas
//segun las rutas o endpoint creadas
app.listen(3000,()=>{
    console.log('Sever listening on port 3000')
})


