// controllers/blogController.js
const Blog = require('../models/Blog');

// 1. Create a new blog
// Use .save() as required
exports.createBlog = async (req, res, next) => {
    try {
        // Create a new blog instance but don't save it yet
        const newBlog = new Blog(req.body);
        // Now, save the instance to the database
        const savedBlog = await newBlog.save();
        res.status(201).json({
            message: 'Blog created successfully!',
            blog: savedBlog
        });
    } catch (error) {
        next(error); // Pass error to the centralized error handler
    }
};

// 2. Get all blogs (with optional category filter)
exports.getAllBlogs = async (req, res, next) => {
    try {
        const { category } = req.query;
        const filter = {};
        if (category) {
            filter.category = category;
        }

        const blogs = await Blog.find(filter);
        res.status(200).json(blogs);
    } catch (error) {
        next(error);
    }
};

// 3. Get a single blog by its ID and increment views
exports.getBlogById = async (req, res, next) => {
    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog) {
            return res.status(404).json({ message: 'Blog not found' });
        }
        
        // Increment views manually as required
        blog.views += 1;
        await blog.save(); // Save the updated view count

        res.status(200).json(blog);
    } catch (error) {
        next(error);
    }
};

// 4. Update a blog by its ID
exports.updateBlog = async (req, res, next) => {
    try {
        const updatedBlog = await Blog.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true, // Return the modified document
                runValidators: true // Run schema validators on update
            }
        );
        if (!updatedBlog) {
            return res.status(404).json({ message: 'Blog not found' });
        }
        res.status(200).json({
            message: 'Blog updated successfully!',
            blog: updatedBlog
        });
    } catch (error) {
        next(error);
    }
};

// 5. Delete a blog by its ID
exports.deleteBlog = async (req, res, next) => {
    try {
        const deletedBlog = await Blog.findByIdAndDelete(req.params.id);
        if (!deletedBlog) {
            return res.status(404).json({ message: 'Blog not found' });
        }
        res.status(200).json({ message: 'Blog deleted successfully' });
    } catch (error) {
        next(error);
    }
};