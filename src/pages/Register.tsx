import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link, useSearchParams } from 'react-router-dom';
import { Container, Section, Card, Input, Button, Badge } from '../components/Primitives';
import { useDatabase } from '../context/DatabaseContext';
import { useAuth } from '../context/AuthContext';
import { PVCStatus, UserRole } from '../types';
import { CheckSquare, User, Phone, Mail, Award, CheckCircle, ArrowRight, Lock } from 'lucide-react';

export default function Register() {
  const { states, lgas, wards, educationalInstitutions, organizations } = useDatabase();
  const org = organizations?.[0];
  const { signUp } = useAuth();
  const [searchParams] = useSearchParams();
  const referralFromUrl = searchParams.get('ref') || '';

  // Form State
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [gender, setGender] = useState('male');
  const [age, setAge] = useState('');
  const [occupation, setOccupation] = useState('');
  const [schoolId, setSchoolId] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedLga, setSelectedLga] = useState('');
  const [selectedWard, setSelectedWard] = useState('');
  const [pvcStatus, setPvcStatus] = useState<PVCStatus>(PVCStatus.REGISTERED_WITH_PVC);
  const [volunteerInterest, setVolunteerInterest] = useState(false);
  const [referralCode, setReferralCode] = useState('');

  // Register state machine
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [registeredCard, setRegisteredCard] = useState<{ id: string; name: string; timestamp: string } | null>(null);

  // Cascading filters
  const filteredLgas = lgas.filter(l => !selectedState || l.state_id === selectedState);
  const filteredWards = wards.filter(w => !selectedLga || w.lga_id === selectedLga);
  const filteredSchools = educationalInstitutions.filter(s => !selectedState || s.state_id === selectedState);

  // Sync state and referral from search parameters
  useEffect(() => {
    if (states.length > 0) {
      setSelectedState(states[0].id);
    }
    if (referralFromUrl) {
      setReferralCode(referralFromUrl);
    }
  }, [states, referralFromUrl]);

  // Reset LGA and Ward on state change, or select first LGA when available
  useEffect(() => {
    if (filteredLgas.length > 0) {
      setSelectedLga(filteredLgas[0].id);
    } else {
      setSelectedLga('');
    }
  }, [selectedState, lgas]);

  useEffect(() => {
    if (filteredWards.length > 0) {
      setSelectedWard(filteredWards[0].id);
    } else {
      setSelectedWard('');
    }
  }, [selectedLga, wards]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !password) {
      setErrorMsg('Please fill out all required fields.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const { error, userId } = await signUp(email, password, {
        fullName,
        phone,
        stateId: selectedState,
        lgaId: selectedLga,
        wardId: selectedWard,
        eduId: schoolId,
        referralCode,
        role: volunteerInterest ? UserRole.VOLUNTEER_COORDINATOR : UserRole.SUPPORTER,
        organizationId: org?.id || ''
      });

      if (error) {
        setErrorMsg(error.message || 'Registration failed. Please try again.');
      } else {
        const displayId = userId ? `NDV-${userId.substring(0, 8).toUpperCase()}` : `NDV-PENDING`;
        setRegisteredCard({
          id: displayId,
          name: fullName,
          timestamp: new Date().toLocaleDateString('en-NG', { dateStyle: 'long' }),
        });
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'An unexpected registration error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container size="sm" className="py-12">
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-gray-950 dark:text-neutral-50 mb-3 tracking-tight">
          Join the Movement
        </h1>
        <p className="text-sm text-gray-500 dark:text-neutral-400 max-w-md mx-auto leading-relaxed">
          Sign up to register as an official supporter or volunteer of the {org?.name || 'Initiative'} Pilot.
        </p>
      </div>

      {!registeredCard ? (
        <div className="text-left">
          <Card className="p-6 sm:p-8">
            <form onSubmit={handleRegister} className="flex flex-col gap-5">
              
              {errorMsg && (
                <div className="p-3.5 rounded-lg bg-brand-red/5 border border-brand-red/10 text-xs text-brand-red font-semibold text-left">
                  {errorMsg}
                </div>
              )}

              {/* Personal Information */}
              <h3 className="text-xs font-mono font-bold tracking-wider text-gray-400 dark:text-neutral-500 uppercase border-b border-gray-100 dark:border-neutral-800 pb-2">
                1. Personal Identity
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Input
                  id="fullName"
                  label="Full Name"
                  required
                  placeholder="Enter your name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  leftIcon={<User className="w-4 h-4 text-gray-400" />}
                />
                <Input
                  id="email"
                  label="Email Address"
                  required
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  leftIcon={<Mail className="w-4 h-4 text-gray-400" />}
                />
                <Input
                  id="password"
                  label="Password"
                  required
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  leftIcon={<Lock className="w-4 h-4 text-gray-400" />}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Input
                  id="phone"
                  label="Phone Number"
                  placeholder="e.g. 08030000000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  leftIcon={<Phone className="w-4 h-4 text-gray-400" />}
                />
                <div className="flex flex-col gap-1.5 text-left">
                  <label className="text-xs font-medium text-gray-700 dark:text-neutral-300">Gender</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full rounded-lg border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3.5 py-2 text-sm text-gray-900 dark:text-neutral-100 placeholder-gray-400 focus:border-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green/20"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <Input
                  id="age"
                  label="Age"
                  type="number"
                  placeholder="e.g. 24"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                />
              </div>

              {/* Local Area Information */}
              <h3 className="text-xs font-mono font-bold tracking-wider text-gray-400 dark:text-neutral-500 uppercase border-b border-gray-100 dark:border-neutral-800 pb-2 mt-2">
                2. Area & Demographics
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5 text-left">
                  <label className="text-xs font-medium text-gray-700 dark:text-neutral-300">State</label>
                  <select
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                    disabled
                    className="w-full rounded-lg border border-gray-200 dark:border-neutral-800 bg-gray-50 dark:bg-neutral-950 px-3.5 py-2 text-sm text-gray-500 dark:text-neutral-400"
                  >
                    {states.map((st) => (
                      <option key={st.id} value={st.id}>{st.name}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5 text-left">
                  <label className="text-xs font-medium text-gray-700 dark:text-neutral-300">Local Government Area (LGA)</label>
                  <select
                    value={selectedLga}
                    onChange={(e) => setSelectedLga(e.target.value)}
                    className="w-full rounded-lg border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3.5 py-2 text-sm text-gray-900 dark:text-neutral-100 placeholder-gray-400 focus:border-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green/20"
                  >
                    <option value="">Select LGA</option>
                    {filteredLgas.map((lg) => (
                      <option key={lg.id} value={lg.id}>{lg.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5 text-left">
                  <label className="text-xs font-medium text-gray-700 dark:text-neutral-300">Ward</label>
                  <select
                    value={selectedWard}
                    onChange={(e) => setSelectedWard(e.target.value)}
                    className="w-full rounded-lg border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3.5 py-2 text-sm text-gray-900 dark:text-neutral-100 placeholder-gray-400 focus:border-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green/20"
                  >
                    <option value="">Select Ward</option>
                    {filteredWards.map((wd) => (
                      <option key={wd.id} value={wd.id}>{wd.name}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5 text-left">
                  <label className="text-xs font-medium text-gray-700 dark:text-neutral-300">Educational Institution (if student)</label>
                  <select
                    value={schoolId}
                    onChange={(e) => setSchoolId(e.target.value)}
                    className="w-full rounded-lg border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3.5 py-2 text-sm text-gray-900 dark:text-neutral-100 placeholder-gray-400 focus:border-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green/20"
                  >
                    <option value="">Not a student</option>
                    {filteredSchools.map((sch) => (
                      <option key={sch.id} value={sch.id}>{sch.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  id="occupation"
                  label="Occupation"
                  placeholder="e.g. Engineer, Student"
                  value={occupation}
                  onChange={(e) => setOccupation(e.target.value)}
                />
                <div className="flex flex-col gap-1.5 text-left">
                  <label className="text-xs font-medium text-gray-700 dark:text-neutral-300">PVC Status</label>
                  <select
                    value={pvcStatus}
                    onChange={(e) => setPvcStatus(e.target.value as PVCStatus)}
                    className="w-full rounded-lg border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3.5 py-2 text-sm text-gray-900 dark:text-neutral-100 placeholder-gray-400 focus:border-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green/20"
                  >
                    <option value={PVCStatus.REGISTERED_WITH_PVC}>Registered, have my PVC</option>
                    <option value={PVCStatus.REGISTERED_NO_PVC}>Registered, don't have PVC yet</option>
                    <option value={PVCStatus.NOT_REGISTERED}>Not registered to vote</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  id="refCode"
                  label="Referral Advocate"
                  placeholder="e.g. Campaign name, or REF-1234"
                  value={referralCode}
                  onChange={(e) => setReferralCode(e.target.value)}
                />
                <div className="flex items-start gap-2.5 mt-6 text-left">
                  <input
                    id="volunteerInterest"
                    type="checkbox"
                    checked={volunteerInterest}
                    onChange={(e) => setVolunteerInterest(e.target.checked)}
                    className="h-4 w-4 rounded text-brand-green focus:ring-brand-green border-gray-300 mt-0.5"
                  />
                  <label htmlFor="volunteerInterest" className="text-xs font-semibold text-gray-700 dark:text-neutral-300 leading-normal">
                    I want to volunteer as a Coordinator / Campus Ambassador
                  </label>
                </div>
              </div>

              <Button
                id="btn-submit-registration"
                type="submit"
                variant="primary"
                size="lg"
                className="w-full mt-4"
                isLoading={isSubmitting}
              >
                Register Now
              </Button>
            </form>
          </Card>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-6">
          {/* Visual Supporter ID Card Display */}
          <div className="w-full max-w-sm bg-gradient-to-br from-brand-green to-brand-green-dark border-0 p-8 text-white text-left relative overflow-hidden rounded-2xl shadow-2xl">
            
            {/* Overlay graphics */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-2xl pointer-events-none" />
            
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                <div className="h-7 w-7 rounded-lg bg-white/20 flex items-center justify-center">
                  <CheckSquare className="w-4 h-4 text-white" />
                </div>
                <span className="font-display text-xs font-bold tracking-widest uppercase">
                  Supporter
                </span>
              </div>
              <Badge variant="success" className="bg-white/10 text-white border-0 text-[9px] font-mono tracking-widest">
                OFFICIAL
              </Badge>
            </div>

            {/* ID Identifier */}
            <div className="mb-10">
              <p className="text-[10px] font-mono text-white/50 uppercase tracking-widest leading-none">
                OFFICIAL SUPPORTER ID
              </p>
              <h2 className="text-2xl font-mono font-bold tracking-wider mt-1.5">
                {registeredCard.id}
              </h2>
            </div>

            {/* Name Details */}
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-mono text-white/50 uppercase tracking-widest leading-none">
                  SUPPORTER NAME
                </p>
                <p className="text-sm font-semibold font-sans mt-1.5 uppercase">
                  {registeredCard.name}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-mono text-white/50 uppercase tracking-widest leading-none">
                  DATE ISSUED
                </p>
                <p className="text-xs font-mono mt-1.5 text-white/80">
                  {registeredCard.timestamp}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-2 max-w-sm text-center">
            <div className="h-10 w-10 rounded-full bg-emerald-50 dark:bg-emerald-950/20 text-brand-green flex items-center justify-center">
              <CheckCircle className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-gray-950 dark:text-neutral-100">
              Registration Successful!
            </h3>
            <p className="text-xs text-gray-500 dark:text-neutral-400 leading-relaxed">
              Welcome to the movement. Your Supporter ID has been generated successfully and saved to the database registries.
            </p>
            
            <div className="flex gap-3 mt-4">
              <Link to="/">
                <Button variant="outline" size="sm">
                  Back Home
                </Button>
              </Link>
              <Link to="/learn">
                <Button variant="primary" size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Start Civic Education
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </Container>
  );
}
