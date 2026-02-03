import { useEffect, useState } from "react"
import { CatCardAdd } from "../components/CatCardADD"
import { CatCardDelete } from "../components/CatCardDelete"


export const Home = () => {
    const [cats, setCats] = useState([])
    const [catSelect, setCatSelect] = useState([])
    const [isLoad, setIsLoad] = useState(true)

    useEffect(() => {
        hdlFetch()
    }, [])

    const hdlFetch = () => {
        setIsLoad(true)
        fetch('https://api.thecatapi.com/v1/images/search?limit=10')
            .then((data) => data.json())
            .then((result) => {
                console.log(result)
                setCats(result)
                setIsLoad(false)
            })
    }

    // เพิ่ม แมว 
    const hdlSelectCat = (id) => {
        const index = cats.findIndex(e => e.id == id)
        setCatSelect(prv => [...prv, cats[index]])
    }

    // ลด แมว 
    const hdlDeleteCat = (id) => {

        // สร้าง copy มา แล้วตัดออก ค่อยเอาใส่กลับเข้าไป
        const copy = [...catSelect]
        const index = catSelect.findIndex(e => e.id == id)
        copy.splice(index, 1)
        setCatSelect(copy)
    }

    console.log("select", catSelect)

    return (
        <div>
            <div style={{ height: "100px", backgroundColor: "pink", textAlign: "center", fontSize: "50px", color: "black", fontWeight: "bold" }}>
                HomePage
            </div>

            <div style={{ display: "flex", justifyContent: "center", marginTop: "8px" }}>

                <button style={{ width: "200px", backgroundColor: "red" }} onClick={hdlFetch}>Fetch</button>

            </div>


            {/* css เหมือน div card ด้านล่าง  */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "16px" }}>
                {isLoad
                    ? <p>Loading....</p>
                    : cats.map(e => (
                        <CatCardAdd cat={e} hdlSelectCat={hdlSelectCat} />
                    ))
                }
            </div>

            <hr />


            {/* css เหมือน div card ด้านบน  */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "16px" }}>
                {catSelect.length < 1
                    ? <p>No Cat Selected...</p>
                    : catSelect.map(e => (
                        <CatCardDelete cat={e} hdlDeleteCat={hdlDeleteCat} />
                    ))
                }
            </div>

        </div>
    )
}