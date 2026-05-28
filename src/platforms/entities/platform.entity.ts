import { Column, Model, Table } from 'sequelize-typescript';

@Table
export class Platform extends Model {
  @Column
  name!: string;

  @Column
  manufacturer!: string;
}
