import React, { useContext, useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';
import { updateProfile } from 'firebase/auth';
import auth from '../Firebase/Firebase.config';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import axios from 'axios';

const Register = () => {
    const { registerWithEmailPassword, setUser } = useContext(AuthContext);
    const [upazilas, setUpazilas] = useState([]);
    const [districts, setDistricts] = useState([]);
    const [district, setDistrict] = useState('');
    const [upazila, setUpazila] = useState('');

    const [showPass, setShowPass] = useState(false);

    const navigate = useNavigate();
    const location = useLocation();

    // previous route where user came from
    const from = location.state?.from || '/'; // default to home if no previous route

    useEffect(() => {
        axios.get('/upazilas.json')
            .then(res => setUpazilas(res.data.upazilas))
            .catch(err => console.error(err));

        axios.get('/districts.json')
            .then(res => setDistricts(res.data.districts))
            .catch(err => console.error(err));
    }, []);

    const handleRegister = async (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        const confirmPassword = e.target.confirmPassword.value;
        const name = e.target.name.value;
        const photo = e.target.photo.files[0];
        const blood = e.target.blood.value;

        // Check if password and confirm password match
        if (password !== confirmPassword) {
            return alert("Password and Confirm Password do not match!");
        }

        // Password validation
        const uppercase = /[A-Z]/;
        const lowercase = /[a-z]/;
        if (!uppercase.test(password)) return alert("Password must contain at least ONE uppercase letter");
        if (!lowercase.test(password)) return alert("Password must contain at least ONE lowercase letter");
        if (password.length < 6) return alert("Password must be at least 6 characters");

        // Upload image to imgbb
        const formDataImg = new FormData();
        formDataImg.append('image', photo);

        try {
            const res = await axios.post(
                `https://api.imgbb.com/1/upload?key=c288bf9a517b11d83123d4f58d60e4a3`,
                formDataImg,
                { headers: { 'Content-Type': 'multipart/form-data' } }
            );

            const mainPhotoUrl = res.data.data.display_url;

            const formData = {
                email,
                password,
                name,
                mainPhotoUrl,
                blood,
                district,
                upazila
            };

            if (res.data.success === true) {
                registerWithEmailPassword(email, password)
                    .then((userCredential) => {
                        updateProfile(auth.currentUser, {
                            displayName: name,
                            photoURL: mainPhotoUrl
                        }).then(() => {
                            setUser(userCredential.user);

                            axios.post('https://assignment11backend.vercel.app/users', formData)
                                .then(res => {
                                    console.log(res.data);
                                    // Redirect to previous page dynamically
                                    navigate(from, { replace: true });
                                })
                                .catch(err => console.log(err));
                        });
                    })
                    .catch(err => console.log(err));
            }

        } catch (error) {
            console.error(error);
            alert("Something went wrong during registration!");
        }
    };

    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content flex-col items-center">

                <div className="text-center mb-8">
                    <h1 className="text-5xl font-bold">Please Register Now!</h1>
                </div>

                <div className="card bg-base-100 w-full max-w-sm shadow-2xl">
                    <div className="card-body">
                        <form onSubmit={handleRegister} className="fieldset">

                            {/* email */}
                            <label className="label">Email</label>
                            <input name='email' type="email" className="input w-full" placeholder="Email" required />

                            {/* name */}
                            <label className="label">Name</label>
                            <input name='name' type="text" className="input w-full" placeholder="Full Name" required />

                            {/* photo file */}
                            <label className="label">Profile Photo</label>
                            <input name='photo' type="file" className="input w-full" required />

                            {/* blood */}
                            <label className="label text-sm">Blood Group</label>
                            <select name="blood" required className="select select-bordered w-full">
                                <option value="">Select Blood Group</option>
                                <option>A+</option>
                                <option>A-</option>
                                <option>B+</option>
                                <option>B-</option>
                                <option>AB+</option>
                                <option>AB-</option>
                                <option>O+</option>
                                <option>O-</option>
                            </select>

                            {/* district */}
                            <label className="label text-sm">District</label>
                            <select
                                name="district"
                                value={district}
                                onChange={(e) => setDistrict(e.target.value)}
                                className="select select-bordered w-full"
                                required
                            >
                                <option value="">Select Your District</option>
                                {districts?.map(d => <option value={d?.name} key={d.id}>{d?.name}</option>)}
                            </select>

                            {/* upazila */}
                            <label className="label text-sm">Upazila</label>
                            <select
                                name="upazila"
                                value={upazila}
                                onChange={(e) => setUpazila(e.target.value)}
                                className="select select-bordered w-full"
                                required
                            >
                                <option value="">Select Your Upazila</option>
                                {upazilas?.map(u => <option value={u?.name} key={u.id}>{u?.name}</option>)}
                            </select>

                            {/* password */}
                            <label className="label">Password</label>
                            <div className="relative">
                                <input
                                    name="password"
                                    type={showPass ? "text" : "password"}
                                    className="input w-full"
                                    placeholder="Password"
                                    required
                                />
                                <span onClick={() => setShowPass(!showPass)} className="absolute right-3 top-3 text-xl cursor-pointer">
                                    {showPass ? <FaEyeSlash /> : <FaEye />}
                                </span>
                            </div>

                            {/* confirm password */}
                            <label className="label">Confirm Password</label>
                            <div className="relative">
                                <input
                                    name="confirmPassword"
                                    type={showPass ? "text" : "password"}
                                    className="input w-full"
                                    placeholder="Confirm Password"
                                    required
                                />
                                <span onClick={() => setShowPass(!showPass)} className="absolute right-3 top-3 text-xl cursor-pointer">
                                    {showPass ? <FaEyeSlash /> : <FaEye />}
                                </span>
                            </div>

                            <button className="btn btn-neutral mt-4">Register</button>

                            <div className="mt-2">
                                <p>
                                    Already have an account?{" "}
                                    <Link to={'/login'} className='text-red-400'>Login</Link>
                                </p>
                            </div>

                        </form>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Register;
