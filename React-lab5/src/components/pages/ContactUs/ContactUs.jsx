import { useFormik } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';
import './ContactUs.css';

const ContactUs = () => {
    const formik = useFormik({
        initialValues: {
            email: '',
            firstName: '',
            lastName: '',
            phoneNumber: '',
            message: '',
        },
        validationSchema: Yup.object({
            email: Yup.string().email('Invalid email address').required('Required'),
            firstName: Yup.string().required('Required'),
            lastName: Yup.string().required('Required'),
            phoneNumber: Yup.string(),
            message: Yup.string()
                .min(10, 'Must be at least 10 characters')
                .max(500, 'Must be 500 characters or less')
                .required('Required'),
        }),
        onSubmit: (values, { resetForm }) => {
            toast.success('Message sent successfully!');
            resetForm();
        },
    });

    return (
        <div className="contact-container">
            <h2>Contact Us</h2>
            <form onSubmit={formik.handleSubmit}>
                <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.email}
                        className={formik.touched.email && formik.errors.email ? 'error' : ''}
                    />
                    {formik.touched.email && formik.errors.email ? (
                        <div className="error-message">{formik.errors.email}</div>
                    ) : null}
                </div>

                <div className="form-group">
                    <label htmlFor="firstName">First Name</label>
                    <input
                        id="firstName"
                        name="firstName"
                        type="text"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.firstName}
                        className={formik.touched.firstName && formik.errors.firstName ? 'error' : ''}
                    />
                    {formik.touched.firstName && formik.errors.firstName ? (
                        <div className="error-message">{formik.errors.firstName}</div>
                    ) : null}
                </div>

                <div className="form-group">
                    <label htmlFor="lastName">Last Name</label>
                    <input
                        id="lastName"
                        name="lastName"
                        type="text"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.lastName}
                        className={formik.touched.lastName && formik.errors.lastName ? 'error' : ''}
                    />
                    {formik.touched.lastName && formik.errors.lastName ? (
                        <div className="error-message">{formik.errors.lastName}</div>
                    ) : null}
                </div>

                <div className="form-group">
                    <label htmlFor="phoneNumber">Phone Number (Optional)</label>
                    <input
                        id="phoneNumber"
                        name="phoneNumber"
                        type="text"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.phoneNumber}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="message">Message</label>
                    <textarea
                        id="message"
                        name="message"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.message}
                        className={formik.touched.message && formik.errors.message ? 'error' : ''}
                    />
                    {formik.touched.message && formik.errors.message ? (
                        <div className="error-message">{formik.errors.message}</div>
                    ) : null}
                </div>

                <button type="submit" className="submit-btn">Submit</button>
            </form>
        </div>
    );
};

export default ContactUs;
