import prisma from './lib/prisma';
async function main(){
await prisma.$transaction(async tx=>{
await tx.appointment.deleteMany();await tx.patient.deleteMany();await tx.doctor.deleteMany();
const d1=await tx.doctor.create({data:{name:'Dr. Priya Sharma',specialty:'Cardiology',email:'priya.sharma@hospital.io'}});
const d2=await tx.doctor.create({data:{name:'Dr. Vikram Rao',specialty:'Neurology',email:'vikram.rao@hospital.io'}});
const p1=await tx.patient.create({data:{name:'Aditi Mehra',email:'aditi@example.com',phone:'9876543210',dateOfBirth:new Date('1990-04-12')}});
const p2=await tx.patient.create({data:{name:'Rahul Singh',email:'rahul@example.com'}});
await tx.appointment.createMany({data:[{patientId:p1.id,doctorId:d1.id,appointmentDate:new Date(Date.now()+86400000),notes:'Annual cardiac checkup'},{patientId:p2.id,doctorId:d2.id,appointmentDate:new Date(Date.now()+172800000)}]});
});console.log('Seed complete: 2 doctors, 2 patients, 2 appointments');
}
main().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>prisma.$disconnect());
