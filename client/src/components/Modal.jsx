function Modal({ mensaje, cerrar }) {
  return (
    <div className="modal" onClick={cerrar}>
      <div className="modal-contenido" onClick={(e) => e.stopPropagation()}>
        <h3>Confirmación</h3>
        <p>{mensaje}</p>
        <button onClick={cerrar}>Aceptar</button>
      </div>
    </div>
  )
}

export default Modal