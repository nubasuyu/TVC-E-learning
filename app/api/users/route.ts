import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';

// GET: Fetch all users OR a single user with their access grants
export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const userIdParam = searchParams.get('userId');

    // If userId is provided, return that user with their access grants
    if (userIdParam) {
      const userId = parseInt(userIdParam);
      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { 
          id: true, 
          name: true, 
          email: true, 
          role: true, 
          isApproved: true, 
          createdAt: true,
          examAccess: {
            include: { examBody: true }
          },
          subjectAccess: {
            include: { subject: true }
          }
        },
      });

      if (!user) {
        return NextResponse.json({ error: 'User not found' }, { status: 404 });
      }

      return NextResponse.json({ user });
    }

    // Otherwise, return all users (pending first)
    const users = await prisma.user.findMany({
      select: { id: true, name: true, email: true, role: true, isApproved: true, createdAt: true },
      orderBy: { isApproved: 'asc' },
    });
    return NextResponse.json({ users });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 });
  }
}

// POST: Create new staff OR grant access
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const accessType = searchParams.get('access');

    // Handle access grants
    if (accessType) {
      const body = await request.json();
      const { userId } = body;

      if (accessType === 'exam') {
        const { examBodyId } = body;
        await prisma.userExamAccess.create({
          data: { userId: Number(userId), examBodyId: Number(examBodyId) },
        });
        return NextResponse.json({ success: true, message: 'Exam access granted' });
      }

      if (accessType === 'subject') {
        const { subjectId } = body;
        await prisma.userSubjectAccess.create({
          data: { userId: Number(userId), subjectId: Number(subjectId) },
        });
        return NextResponse.json({ success: true, message: 'Subject access granted' });
      }

      return NextResponse.json({ error: 'Invalid access type' }, { status: 400 });
    }

    // Otherwise, create a new user (staff)
    const body = await request.json();
    const { name, email, password, role } = body;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json({ error: 'User already exists with this email' }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: { 
        name, 
        email, 
        password: hashedPassword, 
        role, 
        isApproved: true
      },
    });

    return NextResponse.json({ success: true, user });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to process request' }, { status: 500 });
  }
}

// PATCH: Update a user's status or role
export async function PATCH(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { id, isApproved, role } = body;

    const updatedUser = await prisma.user.update({
      where: { id: parseInt(id) },
      data: { isApproved, role },
    });
    return NextResponse.json({ success: true, user: updatedUser });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update user' }, { status: 500 });
  }
}

// DELETE: Delete a user OR revoke access
export async function DELETE(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const accessType = searchParams.get('access');

    // Handle access revocation
    if (accessType) {
      const userId = Number(searchParams.get('userId'));
      
      if (accessType === 'exam') {
        const examBodyId = Number(searchParams.get('examBodyId'));
        await prisma.userExamAccess.delete({
          where: { userId_examBodyId: { userId, examBodyId } },
        });
        return NextResponse.json({ success: true, message: 'Exam access revoked' });
      }

      if (accessType === 'subject') {
        const subjectId = Number(searchParams.get('subjectId'));
        await prisma.userSubjectAccess.delete({
          where: { userId_subjectId: { userId, subjectId } },
        });
        return NextResponse.json({ success: true, message: 'Subject access revoked' });
      }

      return NextResponse.json({ error: 'Invalid access type' }, { status: 400 });
    }

    // Otherwise, delete the user
    const id = searchParams.get('id');
    await prisma.user.delete({ where: { id: parseInt(id || '0') } });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to process request' }, { status: 500 });
  }
}