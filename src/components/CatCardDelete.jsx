// เหมือน CatCardAdd ทุกอย่าง ยกเว้น props ที่ส่งมา และตอนใช้

export const CatCardDelete = ({ cat, hdlDeleteCat }) => {
    return (
        <div style={{ height: "220px", width: "300px", border: "2px solid blue", margin: "8px" }}>
            <div style={{ height: "150px", overflow: "hidden" }}>
                {/* ตรงนี้ */}
                <img src={cat?.url} style={{ maxWidth: "300px", objectFit: "cover" }} />

            </div>
            <div style={{ display: "flex", gap: "8px", justifyContent: "space-evenly", margin: "3px" }}>

                {/* ตรงนี้ */}
                <p style={{ textAlign: "center" }}>catID {cat?.id}</p>
                <button onClick={() => hdlDeleteCat(cat?.id)}>Delete</button>

            </div>
        </div>
    )
}