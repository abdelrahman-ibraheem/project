import { connection } from "../../DB/connection.db.js";

export const create = (req, res, next) => {
    const { title, content, authorId } = req.body;
    console.log({ title, content, authorId });
    const sql = `select * from users where u_id=?`
    connection.execute(sql, [authorId], (error, data) => {
        if (error) {
            return res.status(500).json({ message: "Fail to execute this query", error })
        }
        if (!data.length) {
            return res.status(404).json({ message: "In-valid author Id" })
        }
        const insertQuery = `insert into  blogs (b_title , b_content , b_author_id)  values(?,?,?)`
        connection.execute(insertQuery, [title, content, authorId], (error, data) => {
            if (error) {
                return res.status(500).json({ message: "Fail to execute this query", error })
            }

            return res.status(201).json({ message: "Done", data })

        })

    })

}

export const list = (req, res, next) => {

    const sql = `select users.u_firstName , blogs.* from blogs inner join users on users.u_id= blogs.b_author_id `
    connection.execute(sql, (error, data) => {
        if (error) {
            return res.status(500).json({ message: "Fail to execute this query", error })
        }
        return res.status(200).json({ message: "Done", data })


    })

}