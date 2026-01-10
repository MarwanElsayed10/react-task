const validation = {
  validateField(name, value) {
    switch (name) {
      case "title":
        return value.trim() === "" ? "Post title is required" : "";
      case "body":
        return value.trim() === "" ? "Post body is required" : "";
      case "userId":
        return value === "" ? "Please select an author for this post" : "";
      default:
        return "";
    }
  },

  validateForm(formData) {
    const errors = {};
    Object.keys(formData).forEach((key) => {
      const error = this.validateField(key, formData[key]);
      if (error) errors[key] = error;
    });
    return errors;
  },
};

export default validation;
