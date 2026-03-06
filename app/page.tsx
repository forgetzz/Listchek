"use client"

import Image from "next/image";
import { useEffect, useState } from "react";
interface Datas {
  nama: string
  Nilai1: number
  Nilai2: number
  Nilai3: number
  Nilai4: number
}
export default function Home() {
  const [poolsValue, setPoolsValue] = useState<Datas[]>([
    { nama: "Mahasiswa-1", Nilai1: 0, Nilai2: 0, Nilai3: 0, Nilai4: 0 },
    { nama: "Mahasiswa-2", Nilai1: 0, Nilai2: 0, Nilai3: 0, Nilai4: 0 },
    { nama: "Mahasiswa-3", Nilai1: 0, Nilai2: 0, Nilai3: 0, Nilai4: 0 },
    { nama: "Mahasiswa-4", Nilai1: 0, Nilai2: 0, Nilai3: 0, Nilai4: 0 },
    { nama: "Mahasiswa-5", Nilai1: 0, Nilai2: 0, Nilai3: 0, Nilai4: 0 },
    { nama: "Mahasiswa-6", Nilai1: 0, Nilai2: 0, Nilai3: 0, Nilai4: 0 },
    { nama: "Mahasiswa-7", Nilai1: 0, Nilai2: 0, Nilai3: 0, Nilai4: 0 },
    { nama: "Mahasiswa-8", Nilai1: 0, Nilai2: 0, Nilai3: 0, Nilai4: 0 },
    { nama: "Mahasiswa-9", Nilai1: 0, Nilai2: 0, Nilai3: 0, Nilai4: 0 },
    { nama: "Mahasiswa-10", Nilai1: 0, Nilai2: 0, Nilai3: 0, Nilai4: 0 },
  ])
  const [formNilai, setFormNilai] = useState<Omit<Datas, "nama">>({
    Nilai1: 0,
    Nilai2: 0,
    Nilai3: 0,
    Nilai4: 0,
  })
  const [selectedMahasiswa, setSelectedMahasiswa] = useState("Mahasiswa-1")
  const mahasiswa = ["Mahasiswa-1", "Mahasiswa-2", "Mahasiswa-3 ", "Mahasiswa-4 ", "Mahasiswa-5", "Mahasiswa-6" , "Mahasiswa-7" , "Mahasiswa-8", "Mahasiswa-9" , "Mahasiswa-10"]
  const Nilai1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  const Nilai2 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  const Nilai3 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  const Nilai4 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]


  // const poolsValue = [{
  //   nama: "Mahasiswa-1",
  //   Nilai1: 1,
  //   Nilai2: 2,
  //   Nilai3: 3,
  //   Nilai4: 4,
  // }, {
  //   nama: "Mahasiswa-2",
  //   Nilai1: 1,
  //   Nilai2: 2,
  //   Nilai3: 3,
  //   Nilai4: 4,
  // }, {
  //   nama: "Mahasiswa-2",
  //   Nilai1: 1,
  //   Nilai2: 2,
  //   Nilai3: 3,
  //   Nilai4: 4,
  // },{
  //   nama: "Mahasiswa-2",
  //   Nilai1: 1,
  //   Nilai2: 2,
  //   Nilai3: 3,
  //   Nilai4: 4,
  // },{
  //   nama: "Mahasiswa-2",
  //   Nilai1: 1,
  //   Nilai2: 2,
  //   Nilai3: 3,
  //   Nilai4: 4,
  // },{
  //   nama: "Mahasiswa-2",
  //   Nilai1: 1,
  //   Nilai2: 2,
  //   Nilai3: 3,
  //   Nilai4: 4,
  // },{
  //   nama: "Mahasiswa-2",
  //   Nilai1: 1,
  //   Nilai2: 2,
  //   Nilai3: 3,
  //   Nilai4: 4,
  // },]

  const updateValue = () => {
    setPoolsValue((prev) =>
      prev.map((mhs) =>
        mhs.nama === selectedMahasiswa
          ? { ...mhs, ...formNilai }
          : mhs
      )
    )
  }
  useEffect(() => {
    console.log(selectedMahasiswa)
  }, [selectedMahasiswa])

  return (
    <div>
      <section className="flex min-h-screen items-center justify-center bg-zinc-50 gap-9 font-sans dark:bg-black">
        <div className="Mahasiswa flex flex-col gap-9">
          <label htmlFor="Mahasiswa" className=" border-b-white border-b-2 p-3 rounded-sm"> Mahasiswa </label>
          <select className="border-2 border-y-zinc-100 rounded-2xl p-3" onChange={(e) => setSelectedMahasiswa(e.target.value)} >
            {mahasiswa.map((item, index) => (
              <div className="text-black" key={index}>
                <option key={index} value={item}>
                  {item}
                </option>
              </div>
            ))}
          </select>
        </div>

        <div className="Aspect-1 flex flex-col gap-9">
          <label htmlFor="Mahasiswa" className=" border-b-white border-b-2 p-3 rounded-sm"> Aspek Nilai 1 </label>
          <select onChange={(e) =>
            setFormNilai({
              ...formNilai,
              Nilai1: Number(e.target.value),
            })
          } className="border-2 border-y-zinc-100 rounded-2xl p-3 "  >
            {Nilai1.map((item, index) => (
              <div className="bg-red-500 text-black" key={index}>
                <option key={index} value={item}>
                  {item}
                </option>
              </div>
            ))}
          </select>

        </div>

        <div className="Aspect-2 flex flex-col gap-9">
          <label htmlFor="Mahasiswa" className=" border-b-white border-b-2 p-3 rounded-sm"> Aspek Nilai 2 </label>
          <select onChange={(e) =>
            setFormNilai({
              ...formNilai,
              Nilai2: Number(e.target.value),
            })
          }  className="border-2 border-y-zinc-100 rounded-2xl p-3 " >
            {Nilai1.map((item, index) => (
              <div className="bg-red-500 text-black" key={index}>
                <option key={index} value={item}>
                  {item}
                </option>
              </div>
            ))}
          </select>

        </div>
        <div className="Aspect-3 flex flex-col gap-9">
          <label htmlFor="Mahasiswa" className=" border-b-white border-b-2 p-3 rounded-sm"> Aspek Nilai 3 </label>
          <select onChange={(e) =>
            setFormNilai({
              ...formNilai,
              Nilai3: Number(e.target.value),
            })
          } className="border-2 border-y-zinc-100 rounded-2xl p-3" >
            {Nilai1.map((item, index) => (
              <div className="bg-red-500 text-black" key={index}>
                <option key={index} value={item}>
                  {item}
                </option>
              </div>
            ))}
          </select>

        </div>

        <div className="Aspect-4 flex flex-col gap-9">
          <label htmlFor="Mahasiswa" className=" border-b-white border-b-2 p-3 rounded-sm"> Aspek Nilai 4 </label>
          <select onChange={(e) =>
            setFormNilai({
              ...formNilai,
              Nilai4: Number(e.target.value),
            })
          } className="border-2 border-y-zinc-100 rounded-2xl p-3" >
            {Nilai1.map((item, index) => (
              <div className="bg-red-500 text-black" key={index}>
                <option key={index} value={item}>
                  {item}
                </option>
              </div>
            ))}
          </select>

        </div>

        <div className="ml-30 bg-blue-300 p-3 rounded-2xl">
          <button onClick={updateValue} className="text-black">
            SIMPAN
          </button>
        </div>
      </section>
      <div className="">
        <h1 className="p-5 text-3xl drop-shadow-[8px_5px_8px_rgba(255,251,255,0.8)]">
          HASIL
        </h1>
        <pre>{JSON.stringify(poolsValue, null, 2)}</pre>
      </div>
    </div>
  );
}
