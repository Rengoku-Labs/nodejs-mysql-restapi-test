import { pool } from "../db.js";

export const getEmployees = async (req, res) => {
  const [rows] = await pool.query("select * from employee");
  res.send(rows);
};

export const postEmployees = async (req, res) => {
  const {id, name, salary } = req.body;
  const [rows] = await pool.query(
    "INSERT INTO employee (id,name, salary) VALUES (?,?,?)",
    [id, name, salary],
  );
  console.log(req.body);
  res.send({
    id: rows.insertId,
    name,
    salary,
  });
};

export const getEmployee = async (req, res) => {
  const [arows] = await pool.query("SELECT * FROM employee WHERE id=?", [
    req.params.id,
  ]);

  if (arows.length <= 0)
    return res.status(404).json({
      message: "employe not found",
    });
  res.send(arows[0]);
};
export const deleteEmployees = async (req, res) => {
    const [result] =await pool.query('delete from employee where id= ?',[req.params.id])

    if(result.affectedRows <= 0) return res.status(404).json({
        message: 'employee no found'
    })
    res.sendStatus(204)
}

export const updateEmployees = async (req, res) =>{
    const id=parseInt (req.params.id)
    

    const {name, salary} = req.body

    const [result] = await pool.query ('UPDATE employee SET name = IFNULL(?, name) , salary = IFNULL(?, salary) WHERE id = ?', [name, salary, id])
    
    if(result.affectedRows===0) return res.status(404).json({
        message:'employee not found'
    })

    const [arows] = await pool.query('SELECT * FROM employee WHERE id=?',[id])

    res.json(arows[0])
}

