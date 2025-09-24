import React,{useEffect , useState} from 'react'


const Parfem = () => {
        const [par, setPar] = useState([])
        const [name, setName] = useState("")
        const [price, setPrice] = useState("")
        const [images, setImages] = useState("")
        const [volume, setVolume] = useState("");
        const handleSubmit = async (e) => {
          e.preventDefault();

          const newParfem = {
            name,
            price,
            volume,
            image: images, 
          };

          try {
            let res = await fetch("http://localhost:3000/parfemium", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(newParfem),
            });

            if (res.ok) {
              let data = await res.json();
              alert("Qo‘shildi ✅");

              setName("");
              setPrice("");
              setImages("");
              setVolume("");
            }
          } catch (err) {
            console.error("Xatolik:", err);
          }
        };
        useEffect(() => {
            const fetchPar = async () => {
                try {
                    let res = await fetch("http://localhost:3000/parfemium")
                    let data = await res.json()
                    setPar(data)
                } catch (err) {
                    console.error("Xatolik:", err)
                }
            }
    
            fetchPar()
        }, [])
        console.log(par);
    return (
      <div>
        <div className="flex justify-end pr-[90px] mb-4">
          <button
            className="btn bg-green-500 text-white active:scale-[0.5] transition-all rounded-xl duration-500 hover:scale-[1.1]"
            onClick={() => document.getElementById("my_modal_1").showModal()}
          >
            open modal
          </button>
          <dialog id="my_modal_1" className="modal">
            <div className="modal-box">
              <div method="dialog" className="flex flex-col gap-4">
                <input
                  type="text"
                  className="input w-full"
                  placeholder="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
                <input
                  type="text"
                  className="input w-full"
                  placeholder="price"
                  value={price}
                  onChange={(event) => setPrice(event.target.value)}
                />
                
                <input
                  type="text"
                  className="input w-full"
                  placeholder="volume"
                  value={volume}
                  onChange={(event) => setVolume(event.target.value)}
                />
                <input
                  type="text"
                  className="input w-full"
                  placeholder="images"
                  value={images}
                  onChange={(event) => setImages(event.target.value)}
                />
                <div className="flex gap-4 justify-between">
                  <button
                    className="btn btn-secondary w-max flex justify-end"
                    onClick={handleSubmit}
                  >
                    Add Product
                  </button>
                  <button
                    className="btn btn-accent w-max flex justify-end"
                    onClick={() =>
                      document.getElementById("my_modal_1").close()
                    }
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </dialog>
        </div>

        <div className="flex flex-wrap gap-4">
          {par.map((item) => (
            <div
              key={item.id}
              className=" shadow-lg rounded-2xl px-4 py-2 bg-base-100 w-[22%] flex flex-col justify-center items-center gap-5"
            >
              <img className="w-50 h-60 hover:scale-[1.2] transition-all duration-[0.5s]" src={item.image} alt="" />
              <div className=" text-center">
                <h2 className=" font-bold text-xl">{item.name}</h2>
                <h2>
                  <span className=' text-red-500'> {item.price}</span> {item.volume}
                </h2>
                <button className=" bg-green-500 px-[30px] py-[5px] rounded shadow-2xl active:scale-[0.5] active:bg-green-800 mt-[10px] transition-all duration-[0.5s] text-white font-bold">
                  buy
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
}

export default Parfem