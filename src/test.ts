import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import prisma from './lib/prisma';
import * as p from './patients';
import * as d from './doctors';
import * as a from './appointments';
async function main(){
const token=randomUUID();let patientId:number|undefined;let doctorId:number|undefined;
try {
console.log('── Patients ──');
const patient=await p.createPatient({name:'Test Patient '+token,email:token+'@example.com',phone:'9999999999'});patientId=patient.id;
console.log('Created:',patient.name,patient.id);
const found=await p.getPatient(patient.id);assert.equal(found.id,patient.id);console.log('Found:',found.name);
const updated=await p.updatePatientPhone(patient.id,'8888888888');assert.equal(updated.phone,'8888888888');console.log('Updated phone:',updated.phone);
const results=await p.searchPatients(token);assert.equal(results.length,1);console.log('Search results:',results.length);
console.log('── Doctors ──');
const doctor=await d.createDoctor({name:'Dr. Test',specialty:'General Medicine',email:token+'@hospital.io'});doctorId=doctor.id;console.log('Created:',doctor.name,doctor.id);
assert.equal((await d.getDoctor(doctor.id)).id,doctor.id);
const specialists=await d.listDoctorsBySpecialty('General');assert.ok(specialists.some(x=>x.id===doctor.id));console.log('General Medicine doctors:',specialists.length);
console.log('── Appointments ──');
const appt=await a.bookAppointment(patient.id,doctor.id,new Date(Date.now()+86400000),'Initial consultation');console.log('Booked:',appt.id,'for',appt.patient.name);
const full=await a.getAppointmentFull(appt.id);assert.equal(full.patient.id,patient.id);assert.equal(full.doctor.id,doctor.id);console.log('Full fetch:',full.patient.name,'with',full.doctor.name);
const schedule=await a.getDoctorUpcomingAppointments(doctor.id);assert.equal(schedule.length,1);console.log('Doctor schedule:',schedule.length,'appointment(s)');
await assert.rejects(()=>d.deleteDoctor(doctor.id),{code:'P2003'});
const cancelled=await a.setAppointmentStatus(appt.id,'cancelled');assert.equal(cancelled.status,'cancelled');console.log('Status updated to:',cancelled.status);
await a.setAppointmentStatus(appt.id,'scheduled');assert.equal(await a.cancelAllPatientAppointments(patient.id),1);
await a.deleteAppointment(appt.id);await p.deletePatient(patient.id);patientId=undefined;await d.deleteDoctor(doctor.id);doctorId=undefined;
console.log('── Cleanup ──');console.log('Test data cleaned up. All CRUD checks passed.');
} finally {if(patientId!==undefined)await prisma.patient.deleteMany({where:{id:patientId}});if(doctorId!==undefined)await prisma.doctor.deleteMany({where:{id:doctorId}});}
}
main().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>prisma.$disconnect());
