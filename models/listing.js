const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: String,
    image: { 
        type: Object,
        required: true,
        default: {
            filename: "default",
            url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4UJxpZDzA0jUV-qaOQxghyE3cY-AsT47ukA&s"
        },
        validate: {
            validator: function(v) {
<<<<<<< HEAD
                // Ensure it has url property
=======
>>>>>>> f66e2df (adding new cloudConfig files)
                return v && typeof v === 'object' && v.url;
            },
            message: 'Image must have a URL'
        }
    },
    price: Number,
    location: String,
    country: String,
    reviews:[{
        type:Schema.Types.ObjectId,
        ref:"Review",
    }],
<<<<<<< HEAD
=======
    owner:{
        type:Schema.Types.ObjectId,
        ref:"User",
    },
>>>>>>> f66e2df (adding new cloudConfig files)
});

module.exports = mongoose.model("Listing", listingSchema);