import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";
import { BaseEntity } from "../../../core/database/base.model";

@Entity("faqs")
export class Faq extends BaseEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "varchar", length: 500, nullable: false })
  question: string;

  @Column({ type: "text", nullable: false })
  answer: string;

  @Column({ name: "is_active", type: "boolean", default: true })
  isActive: boolean;
}
