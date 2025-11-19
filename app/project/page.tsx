import type { Metadata } from "next";

export const metadata: Metadata = { title: "Project — Personal Web" };



const modules = [

  { week: 1, project: "ไม่บอก", status: " done " },

  { week: 2, project: "อะไรดี", status: " in progress " },

  { week: 3, project: "หิว มาก มาก", status: " up next " },

];



export default function ProjectPage() {

  return (

    <section className="container">

      <h1>About the Project</h1>

      <p>สรุปหัวข้อโปรเจ็คของฉัน</p>



      <div className="card">

        <h2>Project Plan</h2>

        <table className="table">

          <thead>

            <tr><th>Week</th><th>Project</th><th>Status</th></tr>

          </thead>

          <tbody>

            {modules.map(m => (

              <tr key={m.week}>

                <td>{m.week}</td>

                <td>{m.project}</td>

                <td>{m.status}</td>

              </tr>

            ))}
          </tbody>
        </table>
        <small>    **มีเเค่นี้**   </small>
      </div>
    </section>
  );
}