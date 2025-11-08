import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectList } from './components/project-list/project-list';
import { NavBar } from './components/nav-bar/nav-bar';  
import { FootBar } from './components/foot-bar/foot-bar';
import { AppProject } from './components/app-project/app-project';
import { EditProject } from './components/edit-project/edit-project';
@Component({
  selector: 'app-root',
  imports: [CommonModule, ProjectList , NavBar , FootBar, AppProject, EditProject ],
  templateUrl: './app.html',
  standalone: true,
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('my-first-app');
  showAddProject = false;
  showEditProject = false;
  editingIndex = -1;
  editingProjectCopy: any = null;
  projects = [
    {
      name: "Creation d'un site e-commerce",
      description: "Ce portail e-commerce permettra aux utilisateurs de parcourir les produits, de les ajouter à leur panier et de passer des commandes en ligne. Le backend sera développé en utilisant Node.js et Express, tandis que le frontend sera créé avec Angular.",
      status: 'En cours',
      tasks: [
        { title: 'Créer la base de données', priority: 'Haute', status: 'En attente' },
        { title: 'Créer l\'API REST', priority: 'Moyenne', status: 'En cours' },
        { title: 'Créer le frontend', priority: 'Basse', status: 'En attente' }
      ]
    },
    {
      name: "Création d'une application mobile",
      description: "application mobile va être créée en utilisant flutter et firebase comme backend et base de données , aussi l'authentification sera intégrée en utilisant firebase auth",
      status: 'Terminé',
      tasks: [
        { title: "Créer l'interface utilisateur", priority: 'Basse', status: 'Terminé' }
      ]
    }
  ];

  onAddProject(project: any) {
    this.projects = [project, ...this.projects];
  }

  onEditProject(project: any) {
    const idx = this.projects.indexOf(project);
    if (idx === -1) return;
    this.editingIndex = idx;
    // pass a shallow copy to the modal so Cancel can discard changes
    this.editingProjectCopy = { ...project, tasks: [...(project.tasks || [])] };
    this.showEditProject = true;
  }

  onSaveEdited(updated: any) {
    if (this.editingIndex >= 0) {
      this.projects[this.editingIndex] = updated;
    }
    this.editingIndex = -1;
    this.editingProjectCopy = null;
    this.showEditProject = false;
  }

  onCancelEdit() {
    this.editingIndex = -1;
    this.editingProjectCopy = null;
    this.showEditProject = false;
  }
}
