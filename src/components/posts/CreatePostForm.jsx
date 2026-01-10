import { useState } from "react";
import { useNavigate } from "react-router-dom";
import validation from "../../utils/validation";
import apiService from "../../services/api";
import { AUTHORS } from "../../utils/constants";
// lucide-react icons import
import { ArrowLeft, CircleAlert, FileEdit, Loader2 } from "lucide-react";

const CreatePostForm = ({ onPostCreated }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    body: '',
    userId: ''
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
// handling users typing in fields
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (touched[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: validation.validateField(name, value)
      }));
    }
  };
// handles showing errors if the user didn't insert the right inputs
  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    setErrors(prev => ({
      ...prev,
      [name]: validation.validateField(name, value)
    }));
  };
// handles if all submit terms are successfully completed to submit
  const handleSubmit = async () => {
    const newErrors = validation.validateForm(formData);
    setErrors(newErrors);
    setTouched({ title: true, body: true, userId: true });

    if (Object.keys(newErrors).length > 0) return;

    setIsSubmitting(true);
// sending data to the api after submit and return to main page
    try {
      const data = await apiService.createPost({
        title: formData.title,
        body: formData.body,
        userId: parseInt(formData.userId)
      });

      setTimeout(() => {
        setIsSubmitting(false);
        onPostCreated(data);
        navigate('/');
      }, 800);
    } catch (error) {
      setIsSubmitting(false);
      setErrors({ submit: 'Internal Server Error' });
      console.log(error);
    }
  };

  return (
    <div className="w-full max-w-4xl min-h-screen mx-auto bg-white/95 backdrop-blur rounded-lg shadow-xl p-8">
      {/* header */}
      <div className="flex items-center gap-2 mb-6 pb-4 border-b border-gray-200">
        <FileEdit size={20} />
        <h2 className="text-lg font-semibold">Create a New Post</h2>
      </div>
      <div className="space-y-6 max-w-xl bg-white rounded-2xl pb-12 pt-4 px-4 font-semibold">
        {/* Title */}
        <div>
          <label className="block mb-2">Title</label>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Enter post title"
            className="w-full px-4 py-3 rounded-lg border-none bg-gray-200 focus-within:outline-none"
          />
          {errors.title && touched.title && <p className="text-red-600 font-normal"><CircleAlert className="inline" size={16} strokeWidth={1.25} /> {errors.title}</p>}
        </div>

        {/* Body */}
        <div>
          <label className="block mb-2">Body</label>
          <textarea
            name="body"
            rows={4}
            value={formData.body}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Enter post body"
            className="w-full px-4 py-3 rounded-lg resize-none border-none bg-gray-200 focus-within:outline-none"
          />
          {errors.body && touched.body && <p className="text-red-600 font-normal"><CircleAlert className="inline" size={16} strokeWidth={1.25} /> {errors.body}</p>}
        </div>

        {/* Author */}
        <div>
          <label className="block mb-2">Author</label>
          <select
            name="userId"
            value={formData.userId}
            onChange={handleChange}
            onBlur={handleBlur}
            className="w-full px-4 py-3 rounded-lg border-none bg-gray-200 focus-within:outline-none"
          >
            <option value="">Select Author</option>
            {AUTHORS.map(author => (
              <option key={author.id} value={author.id}>
                {author.name}
              </option>
            ))}
          </select>
          {errors.userId && touched.userId && <p className="text-red-600 font-normal"><CircleAlert className="inline" size={16} strokeWidth={1.25} /> {errors.userId}</p>}
        </div>
        {/* error of the server */}
        {errors.submit && <p className="text-red-600 font-normal w-full border p-3 rounded-2xl bg-red-100 text-center"><CircleAlert className="inline" size={16} strokeWidth={1.25} /> {errors.submit}</p>}
        {/* submit button */}
        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="w-[50%] flex justify-self-end justify-center bg-gray-700 text-white py-3 rounded-lg"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="animate-spin inline text-center" size={16} />	&nbsp;Creating...
            </>
          ) : (
            'Create Post'
          )}
        </button>
          {/* back to the main page button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center justify-self-end gap-2 text-white bg-gray-800/50 px-4 py-2 rounded-lg"
        >
          <ArrowLeft size={18} />
          Back to Posts
        </button>
      </div>
    </div>
  );
};

export default CreatePostForm;
