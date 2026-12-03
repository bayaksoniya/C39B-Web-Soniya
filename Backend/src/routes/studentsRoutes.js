import { Router } from "express";
import { createStudent, getStudents, getStudentsById, updateStudent, deleteStudents } from "../controllers/studentsControllers.js";
const router= Router();
router.get("/", getStudents);
router.get("/:id", getStudentsById);

router.post("/",createStudent);
router.post("/:id",updateStudent);
export default router;
