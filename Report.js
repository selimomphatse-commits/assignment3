import db from "../config/db.js";

class Report {
  static create(reportData, callback) {
    const sql = `
      INSERT INTO reports 
      (faculty, class_name, week, date, course_name, course_code, lecturer_name, students_present, total_students, venue, time, topic, outcomes, recommendations) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    db.query(
      sql,
      [
        reportData.faculty,
        reportData.className,
        reportData.week,
        reportData.date,
        reportData.courseName,
        reportData.courseCode,
        reportData.lecturerName,
        reportData.studentsPresent,
        reportData.totalStudents,
        reportData.venue,
        reportData.time,
        reportData.topic,
        reportData.outcomes,
        reportData.recommendations
      ],
      callback
    );
  }

  static getAll(callback) {
    db.query("SELECT * FROM reports ORDER BY created_at DESC", callback);
  }

  static getById(id, callback) {
    db.query("SELECT * FROM reports WHERE id = ?", [id], callback);
  }

  static update(id, reportData, callback) {
    const sql = `
      UPDATE reports 
      SET faculty=?, class_name=?, week=?, date=?, course_name=?, course_code=?, lecturer_name=?, students_present=?, total_students=?, venue=?, time=?, topic=?, outcomes=?, recommendations=?
      WHERE id=?
    `;
    db.query(
      sql,
      [
        reportData.faculty,
        reportData.className,
        reportData.week,
        reportData.date,
        reportData.courseName,
        reportData.courseCode,
        reportData.lecturerName,
        reportData.studentsPresent,
        reportData.totalStudents,
        reportData.venue,
        reportData.time,
        reportData.topic,
        reportData.outcomes,
        reportData.recommendations,
        id
      ],
      callback
    );
  }

  static delete(id, callback) {
    db.query("DELETE FROM reports WHERE id = ?", [id], callback);
  }
}

export default Report;
