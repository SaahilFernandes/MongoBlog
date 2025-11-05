// models/Blog.js
const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is a required field.'],
        minlength: [5, 'Title must be at least 5 characters long.'],
        maxlength: [100, 'Title cannot exceed 100 characters.']
    },
    content: {
        type: String,
        required: [true, 'Content is a required field.'],
        minlength: [20, 'Content must be at least 20 characters long.']
    },
    author: {
        type: String,
        required: [true, 'Author is a required field.'],
        match: [/^[A-Za-z\s]+$/, 'Author name can only contain letters and spaces.']
    },
    category: {
        type: String,
        enum: {
            values: ["tech", "lifestyle", "education", "travel"],
            message: 'Category must be one of: tech, lifestyle, education, travel.'
        },
        default: 'tech'
    },
    views: {
        type: Number,
        default: 0,
        min: [0, 'Views cannot be negative.']
    },
    isPublished: {
        type: Boolean,
        default: false
    },
    publishedAt: {
        type: Date,
        // Custom validator: 'publishedAt' is required only if 'isPublished' is true
        validate: {
            validator: function(value) {
                // 'this' refers to the document being validated
                if (this.isPublished && !value) {
                    return false; // Validation fails
                }
                return true; // Validation passes
            },
            message: 'publishedAt is required when the blog is published.'
        }
    }
}, {
    // Enable timestamps (createdAt, updatedAt)
    timestamps: true,
    // Disable the version key (__v)
    versionKey: false
});

const Blog = mongoose.model('Blog', blogSchema);

module.exports = Blog;