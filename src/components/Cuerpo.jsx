function Cuerpo() {
  return (
    <>
      
      <section className="px-15">
        <h2 className="font-sans font-bold text-lg">
          Who we are
        </h2>
        <p className="font-sans text-md">
          We are team of creatively diverse. driven. innovative individuals working in various locations from the world.
        </p>
      </section>

      {/* COLUMNAS */}
      <div className="grid grid-cols-2 gap-x-6 gap-y-12 m-8">
        
        {/* COLUMNA IZQUIERDA (Bill, Shae, Griff) */}
        <div className="flex flex-col gap-y-12">
          
          {/* Tarjeta 1: Bill Mahoney */}
          <div className="flex flex-col items-start w-fit">
            <div className="flex items-start">
              <img src="/public/images/photo1.png" alt="Bill" className="w-36 h-56 object-cover" />
              <span className="[writing-mode:vertical-rl] text-[10px] uppercase font-serif">Product Owner</span>
            </div>
            <p className="font-bold text-md">Bill Mahoney</p>
          </div>

          {/* Tarjeta 2: Shae Le */}
          <div className="flex flex-col items-start w-fit">
            <div className="flex items-start">
              <img src="/public/images/photo3.png" alt="Shae" className="w-36 h-56 object-cover" />
              <span className="[writing-mode:vertical-rl] text-[10px] uppercase font-serif">Tech Lead</span>
            </div>
            <p className="font-bold text-md">Shae Le</p>
          </div>

          {/* Tarjeta 3: Griff Richards */}
          <div className="flex flex-col items-start w-fit">
            <div className="flex items-start">
              <img src="/public/images/photo5.png" alt="Griff" className="w-36 h-56 object-cover" />
              <span className="[writing-mode:vertical-rl] text-[10px] uppercase font-serif">Developer</span>
            </div>
            <p className="font-bold text-md">Griff Richards</p>
          </div>

        </div>

        {/* COLUMNA DERECHA (Saba, Skylah, Stan)*/}
        <div className="flex flex-col gap-y-12 pt-16">
          
          {/* Tarjeta 4: Saba Cabrera */}
          <div className="flex flex-col items-start w-fit">
            <div className="flex items-start">
              <img src="/public/images/photo2.png" alt="Saba" className="w-36 h-56 object-cover" />
              <span className="[writing-mode:vertical-rl] text-[10px] uppercase font-serif">Art Director</span>
            </div>
            <p className="font-bold text-md">Saba Cabrera</p>
          </div>

          {/* Tarjeta 5: Skylah Lu */}
          <div className="flex flex-col items-start w-fit">
            <div className="flex items-start">
              <img src="/public/images/photo4.png" alt="Skylah" className="w-36 h-56 object-cover" />
              <span className="[writing-mode:vertical-rl] text-[10px] uppercase font-serif">UX Designer</span>
            </div>
            <p className="font-bold text-md">Skylah Lu</p>
          </div>

          {/* Tarjeta 6: Stan John */}
          <div className="flex flex-col items-start w-fit">
            <div className="flex items-start">
              <img src="/public/images/photo6.png" alt="Stan" className="w-36 h-56 object-cover" />
              <span className="[writing-mode:vertical-rl] text-[10px] uppercase font-serif">Developer</span>
            </div>
            <p className="font-bold text-md">Stan John</p>
          </div>

        </div>

      </div>
    </>
  ); 
}

export default Cuerpo;