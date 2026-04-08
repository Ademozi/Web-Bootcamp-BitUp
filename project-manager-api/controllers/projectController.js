// controllers/projectController.js

const Project = require("../models/Project");

// CREATE — POST /api/projects
const createProject = async (req, res) => {
  try {
    const project = await Project.create({ ...req.body, owner: req.user.id });
    res.status(201).json(project);
  } catch (err) { res.status(400).json({ message: err.message }); }
};

// READ ALL — GET /api/projects
const getProjects = async (req, res) => {
  try {
    const projects = await Project.find({ owner: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json(projects);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// UPDATE — PUT /api/projects/:id
const updateProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!project) return res.status(404).json({ message: 'Not found' });
    res.json(project);
  } catch (err) { res.status(400).json({ message: err.message }); }
};

// DELETE - DELETE /api/projects/:id
const deleteProject = async (req, res) => {
    try{
        await Project.findByIdAndDelete(req.params.id)
        res.json({ message: 'Deleted'});
    } catch (err) { res.status(500).json({ message: err.message });}
};