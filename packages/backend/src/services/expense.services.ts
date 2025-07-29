import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import type {
  CreateExpenseRequest,
  UpdateExpenseRequest,
  GetExpensesRequest,
  MarkExpenseAsPaidRequest,
  Expense,
} from 'shared-types';
import { ExpenseModel } from '../models/expense.model';
import { baseService } from './baseService';

dotenv.config();

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_KEY!);

export class ExpenseService extends baseService<ExpenseModel> {
  constructor() {
    super('expense');
  }

  async createExpense(expenseData: CreateExpenseRequest) {
    try {
      const { data, error } = await supabase
        .from('expense')
        .insert([{ ...expenseData }])
        .select()
        .single();
      if (error) {
        console.error('Error creating expense:', error);
        return null;
      }
      return data;
    } catch (err) {
      console.error('Unexpected error in createExpense:', err);
      return null;
    }
  }

  getExpensesByPage = async (filters: { page?: number; limit?: number }): Promise<Expense[]> => {
    console.log("Service getExpensesByPage called with:", filters);

    const pageNum = Number(filters.page);
    const limitNum = Number(filters.limit);

    if (!Number.isInteger(pageNum) || !Number.isInteger(limitNum)) {
      throw new Error("Invalid filters provided for pagination");
    }

    const from = (pageNum - 1) * limitNum;
    const to = from + limitNum - 1;

    const { data, error } = await supabase
      .from("expense")
      .select("*")
      .order("id", { ascending: false })
      .range(from, to);

    if (error) {
      console.error("❌ Supabase error:", error.message || error);
      return Promise.reject(new Error(`Supabase error: ${error.message || JSON.stringify(error)}`));
    }

    return ExpenseModel.fromDatabaseFormatArray(data || []);
  };

  async getExpenses1() {
    try {
      const { data, error } = await supabase.from('expense').select('*');
      if (error) {
        console.error('Error fetching expenses:', error);
        return null;
      }
      return data;
    } catch (err) {
      console.error('Unexpected error in getExpenses1:', err);
      return null;
    }
  }

  async getExpenses(filters: GetExpensesRequest) {
    try {
      let query = supabase.from('expense').select('*');

      if (filters.vendorId) {
        query = query.eq('vendor_id', filters.vendorId);
      }
      if (filters.category?.length) {
        query = query.in('category', filters.category);
      }
      if (filters.status?.length) {
        query = query.in('status', filters.status);
      }
      if (filters.dateFrom) {
        query = query.gte('date', filters.dateFrom);
      }
      if (filters.dateTo) {
        query = query.lte('date', filters.dateTo);
      }
      if (filters.sortBy) {
        query = query.order(filters.sortBy, { ascending: filters.sortDirection !== 'desc' });
      }

      const { data, error } = await query;
      if (error) {
        console.error('Error fetching expenses with filters:', error);
        return null;
      }
      return data;
    } catch (err) {
      console.error('Unexpected error in getExpenses:', err);
      return null;
    }
  }

  async getExpenseById(id: string) {
    try {
      const { data, error } = await supabase
        .from('expense')
        .select('*')
        .eq('id', id)
        .single();
      if (error) {
        console.error('Error fetching expense by ID:', error);
        return null;
      }
      return data;
    } catch (err) {
      console.error('Unexpected error in getExpenseById:', err);
      return null;
    }
  }

  async updateExpense(id: string, updateData: UpdateExpenseRequest) {
   const expense = await this.getExpenseById(id);
    if(updateData.status === 'PAID' && expense.status !== 'PAID') {
      //send email if have invoice
    }
      try {
      const { data, error } = await supabase
        .from('expense')
        .update({ ...updateData })
        .eq('id', id)
        .select()
        .single();
      if (error) {
        console.error('Error updating expense:', error);
        return null;
      }
      return data;
    } catch (err) {
      console.error('Unexpected error in updateExpense:', err);
      return null;
    }
  }

  async markExpenseAsPaid(id: string, paidData: MarkExpenseAsPaidRequest) {
    try {
      const { data, error } = await supabase
        .from('expense')
        .update({
          status: 'PAID',
          paid_date: paidData.paidDate,
          payment_method: paidData.paymentMethod,
          reference: paidData.reference,
          notes: paidData.notes,
        })
        .eq('id', id)
        .select()
        .single();
      if (error) {
        console.error('Error marking expense as paid:', error);
        return null;
      }
      return data;
    } catch (err) {
      console.error('Unexpected error in markExpenseAsPaid:', err);
      return null;
    }
  }

  async deleteExpense(id: string) {
    try {
      const { error } = await supabase.from('expense').delete().eq('id', id);
      if (error) {
        console.error('Error deleting expense:', error);
        return false;
      }
      return true;
    } catch (err) {
      console.error('Unexpected error in deleteExpense:', err);
      return false;
    }
  }

  async getPettyCashExpenses() {
    try {
      const { data, error } = await supabase
        .from('expense')
        .select('*')
        .eq('category', 'PETTY_CASH');
      if (error) {
        console.error('Error fetching petty cash expenses:', error);
        return null;
      }
      return data;
    } catch (err) {
      console.error('Unexpected error in getPettyCashExpenses:', err);
      return null;
    }
  }
}

export async function getCashboxSummary() {
  const { data, error } = await supabase.from('expense').select('amount, is_income');
  if (error) {
    console.error('❌ שגיאה בקבלת סיכום קופה:', error);
    throw new Error('שגיאה בקבלת סיכום קופה');
  }

  let totalIncome = 0;
  let totalExpense = 0;

  data?.forEach((item) => {
    if (item.is_income) {
      totalIncome += item.amount;
    } else {
      totalExpense += item.amount;
    }
  });

  return {
    totalIncome,
    totalExpense,
    balance: totalIncome - totalExpense,
  };
}
